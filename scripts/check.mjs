import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateBundles } from "./build.mjs";
import { ICONS } from "./icons-data.mjs";
import {
  renderIconsCatalogJson,
  renderIconsCss,
  renderIconsLayeredCss,
  renderIconsSpriteSvg,
  renderLucideMapJson
} from "./gen-icons.mjs";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(rootDir, "src");
const pkg = JSON.parse(readFileSync(join(rootDir, "package.json"), "utf8"));

const expectedLayers = ["tokens.css", "base.css", "layout.css", "components.css", "transitions.css"];
const allSrcFiles = [
  ...expectedLayers,
  "index.css",
  "layered.css",
  "console.css",
  "console.layered.css",
  "icons.css",
  "icons.layered.css"
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function normalizeEol(text) {
  return text.replace(/\r\n/g, "\n");
}

function stripCssCommentsAndStrings(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
}

function checkBalancedDelimiters(label, css) {
  const cleaned = stripCssCommentsAndStrings(css);
  let braces = 0;
  let parens = 0;
  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    if (ch === "{") braces += 1;
    else if (ch === "}") braces -= 1;
    else if (ch === "(") parens += 1;
    else if (ch === ")") parens -= 1;
    if (braces < 0) {
      fail(`${label}: unexpected closing '}'`);
      return;
    }
    if (parens < 0) {
      fail(`${label}: unexpected closing ')'`);
      return;
    }
  }
  if (braces !== 0) fail(`${label}: unbalanced braces (${braces})`);
  if (parens !== 0) fail(`${label}: unbalanced parentheses (${parens})`);
}

function extractCustomPropertyMap(blockText) {
  const map = new Map();
  const re = /(--ak-[a-z0-9-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = re.exec(blockText)) !== null) {
    map.set(m[1], m[2].trim());
  }
  return map;
}

function extractBlockAfter(css, marker) {
  const idx = css.indexOf(marker);
  if (idx === -1) return null;
  const openIdx = css.indexOf("{", idx + marker.length);
  if (openIdx === -1) return null;
  let depth = 0;
  for (let i = openIdx; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        return css.slice(openIdx + 1, i);
      }
    }
  }
  return null;
}

// 1. Verify package.json exports targets exist
for (const [key, target] of Object.entries(pkg.exports ?? {})) {
  if (typeof target !== "string") continue;
  const fullPath = resolve(rootDir, target);
  if (!existsSync(fullPath)) {
    fail(`package.json export "${key}" -> "${target}" does not exist`);
  }
}

// 2. Verify all src CSS files exist and have balanced delimiters
const cssByFile = new Map();
for (const file of allSrcFiles) {
  const fullPath = join(srcDir, file);
  if (!existsSync(fullPath)) {
    fail(`missing source file: src/${file}`);
    continue;
  }
  const content = readFileSync(fullPath, "utf8");
  cssByFile.set(file, content);
  checkBalancedDelimiters(`src/${file}`, content);
}

// 3. Verify token definitions & light/dark parity
const tokensCss = cssByFile.get("tokens.css") ?? "";
const definedTokens = new Set();
for (const match of tokensCss.matchAll(/(--ak-[a-z0-9-]+)\s*:/g)) {
  definedTokens.add(match[1]);
}

const osDarkBlock = extractBlockAfter(tokensCss, ':root:not([data-theme="light"])');
const attrDarkBlock = extractBlockAfter(tokensCss, ':root[data-theme="dark"]');

if (!osDarkBlock) fail('src/tokens.css: missing @media prefers-color-scheme :root:not([data-theme="light"]) block');
if (!attrDarkBlock) fail('src/tokens.css: missing :root[data-theme="dark"] block');

if (osDarkBlock && attrDarkBlock) {
  const osDarkMap = extractCustomPropertyMap(osDarkBlock);
  const attrDarkMap = extractCustomPropertyMap(attrDarkBlock);
  for (const [k, v] of osDarkMap.entries()) {
    if (!attrDarkMap.has(k)) {
      fail(`src/tokens.css: dark token ${k} missing from :root[data-theme="dark"]`);
    } else if (attrDarkMap.get(k) !== v) {
      fail(`src/tokens.css: dark token ${k} differs between OS media query and [data-theme="dark"]`);
    }
  }
  for (const k of attrDarkMap.keys()) {
    if (!osDarkMap.has(k)) {
      fail(`src/tokens.css: dark token ${k} missing from prefers-color-scheme dark block`);
    }
  }
}

// 4. Verify every var(--ak-*) reference exists in tokens.css (or locally declared in that file)
for (const [file, content] of cssByFile.entries()) {
  const cleaned = stripCssCommentsAndStrings(content);
  const localTokens = new Set();
  for (const m of cleaned.matchAll(/(--ak-[a-z0-9-]+)\s*:/g)) {
    localTokens.add(m[1]);
  }
  for (const match of cleaned.matchAll(/var\(\s*(--ak-[a-z0-9-]+)/g)) {
    const token = match[1];
    if (!definedTokens.has(token) && !localTokens.has(token)) {
      fail(`src/${file}: undefined token reference ${token}`);
    }
  }
}

// 5. Enforce "no AI look" & dialog centering guardrails
for (const [file, content] of cssByFile.entries()) {
  const cleaned = stripCssCommentsAndStrings(content);
  if (/(?:linear|radial|conic)-gradient\s*\(/i.test(cleaned)) {
    fail(`src/${file}: gradients are forbidden by AzureKiln design standard`);
  }
  if (/scrollbar-gutter\s*:\s*stable/i.test(cleaned)) {
    fail(`src/${file}: scrollbar-gutter: stable is forbidden (shifts centered dialogs)`);
  }
  for (const match of cleaned.matchAll(/border-radius\s*:\s*([^;]+);/gi)) {
    const val = match[1];
    for (const pxMatch of val.matchAll(/(\d+(?:\.\d+)?)px/g)) {
      const px = Number(pxMatch[1]);
      if (px > 16 && px !== 9999) {
        fail(`src/${file}: border-radius ${px}px violates MD3 scale (max 16px, or 9999px for switches/avatars)`);
      }
    }
  }
}

// 6. Verify index.css and layered.css import the exact same ordered layers
function extractImportFiles(css) {
  return [...css.matchAll(/@import\s+"\.\/([^"]+)"/g)].map((m) => m[1]);
}

const indexImports = extractImportFiles(cssByFile.get("index.css") ?? "");
const layeredImports = extractImportFiles(cssByFile.get("layered.css") ?? "");
if (JSON.stringify(indexImports) !== JSON.stringify(expectedLayers)) {
  fail(`src/index.css imports mismatch: got [${indexImports.join(", ")}]`);
}
if (JSON.stringify(layeredImports) !== JSON.stringify(expectedLayers)) {
  fail(`src/layered.css imports mismatch: got [${layeredImports.join(", ")}]`);
}

// 7. Verify icon data integrity and generated artifact sync
const seenIcons = new Set();
const seenLucide = new Set();
for (const icon of ICONS) {
  if (!/^[a-z0-9-]+$/.test(icon.name)) {
    fail(`scripts/icons-data.mjs: invalid icon name "${icon.name}"`);
  }
  if (seenIcons.has(icon.name)) {
    fail(`scripts/icons-data.mjs: duplicate icon name "${icon.name}"`);
  }
  seenIcons.add(icon.name);
  for (const lucideName of icon.lucide || []) {
    if (seenLucide.has(lucideName)) {
      fail(`scripts/icons-data.mjs: duplicate Lucide mapping "${lucideName}"`);
    }
    seenLucide.add(lucideName);
  }
  if (!Array.isArray(icon.paths) || icon.paths.length === 0) {
    fail(`scripts/icons-data.mjs: icon "${icon.name}" has no SVG paths`);
  }
}

const generatedSyncPairs = [
  ["src/icons.css", renderIconsCss()],
  ["src/icons.layered.css", renderIconsLayeredCss()],
  ["src/icons.svg", renderIconsSpriteSvg()],
  ["src/lucide-map.json", renderLucideMapJson()],
  ["preview/icons-catalog.json", renderIconsCatalogJson()]
];

for (const [relPath, expected] of generatedSyncPairs) {
  const fullPath = join(rootDir, relPath);
  if (!existsSync(fullPath)) {
    fail(`missing generated icon file: ${relPath} (run npm run gen:icons)`);
  } else if (normalizeEol(readFileSync(fullPath, "utf8")) !== normalizeEol(expected)) {
    fail(`${relPath} is out of sync with scripts/icons-data.mjs (run npm run gen:icons)`);
  }
}

// 8. Verify in-memory bundle generation succeeds and stays well-formed
try {
  const {
    flatBundle,
    layeredBundle,
    consoleBundle,
    consoleLayeredBundle,
    iconsBundle,
    iconsLayeredBundle,
    iconsSprite,
    lucideMap
  } = generateBundles();
  if (flatBundle.length < 1000) fail("generated flat bundle unexpectedly small");
  if (layeredBundle.length < 1000) fail("generated layered bundle unexpectedly small");
  if (consoleBundle.length < 1000) fail("generated console bundle unexpectedly small");
  if (consoleLayeredBundle.length < 1000) fail("generated layered console bundle unexpectedly small");
  if (iconsBundle.length < 1000) fail("generated icons bundle unexpectedly small");
  if (iconsLayeredBundle.length < 1000) fail("generated layered icons bundle unexpectedly small");
  if (!iconsSprite.includes("<symbol id=\"ak-search\"")) fail("generated icons SVG sprite missing symbols");
  const parsedLucide = JSON.parse(lucideMap);
  if (Object.keys(parsedLucide).length < 95) fail("lucide-map.json unexpectedly small");
  checkBalancedDelimiters("bundle:azurekiln-webui.css", flatBundle);
  checkBalancedDelimiters("bundle:azurekiln-webui.layered.css", layeredBundle);
  checkBalancedDelimiters("bundle:azurekiln-webui-console.css", consoleBundle);
  checkBalancedDelimiters("bundle:azurekiln-webui-console.layered.css", consoleLayeredBundle);
  checkBalancedDelimiters("bundle:azurekiln-webui-icons.css", iconsBundle);
  checkBalancedDelimiters("bundle:azurekiln-webui-icons.layered.css", iconsLayeredBundle);
  if (!layeredBundle.includes("@layer azurekiln.tokens")) {
    fail("generated layered bundle missing @layer azurekiln.tokens declaration");
  }
} catch (err) {
  fail(`bundle generation failed: ${err instanceof Error ? err.message : String(err)}`);
}

// 9. Verify preview files exist
if (existsSync(join(rootDir, "preview"))) {
  for (const rel of ["preview/index.html", "preview/preview.js", "preview/icons-catalog.json"]) {
    if (!existsSync(join(rootDir, rel))) {
      fail(`missing preview asset: ${rel}`);
    }
  }
}

if (errors.length > 0) {
  console.error("azurekiln-webui checks FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `azurekiln-webui checks PASSED (${allSrcFiles.length} CSS files, ${definedTokens.size} tokens, ${ICONS.length} solid icons, light/dark parity OK, MD3 & no-AI-look rules OK)`
);
