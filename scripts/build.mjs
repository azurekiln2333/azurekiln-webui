import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(rootDir, "package.json"), "utf8"));

const layers = [
  { name: "tokens", file: "tokens.css" },
  { name: "base", file: "base.css" },
  { name: "layout", file: "layout.css" },
  { name: "components", file: "components.css" },
  { name: "transitions", file: "transitions.css" }
];

function parseOutDir(argv) {
  const idx = argv.indexOf("--out");
  if (idx !== -1 && argv[idx + 1]) {
    return resolve(process.cwd(), argv[idx + 1]);
  }
  return join(rootDir, "dist");
}

function indentBlock(css, spaces = 2) {
  const pad = " ".repeat(spaces);
  return css
    .replace(/\r\n/g, "\n")
    .trimEnd()
    .split("\n")
    .map((line) => (line.length > 0 ? pad + line : ""))
    .join("\n");
}

export function generateBundles() {
  const header = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} License | ${pkg.homepage} */\n`;
  const sources = layers.map((layer) => ({
    ...layer,
    css: readFileSync(join(rootDir, "src", layer.file), "utf8").replace(/\r\n/g, "\n").trim()
  }));

  const flatBundle =
    header +
    sources
      .map((item) => `\n/* ===== ${item.file} ===== */\n\n${item.css}\n`)
      .join("");

  const layerOrder = [
    "azurekiln.tokens",
    "azurekiln.base",
    "azurekiln.layout",
    "azurekiln.components",
    "azurekiln.console",
    "azurekiln.icons",
    "azurekiln.transitions"
  ];
  const layerDecl = `@layer ${layerOrder.join(", ")};\n`;
  const layeredBundle =
    header +
    "\n" +
    layerDecl +
    sources
      .map((item) => `\n@layer azurekiln.${item.name} {\n${indentBlock(item.css, 2)}\n}\n`)
      .join("");

  const consoleCss = readFileSync(join(rootDir, "src", "console.css"), "utf8").replace(/\r\n/g, "\n").trim();
  const consoleBundle = `${header}\n${consoleCss}\n`;
  const consoleLayeredBundle = `${header}\n@layer azurekiln.console {\n${indentBlock(consoleCss, 2)}\n}\n`;

  const iconsCss = readFileSync(join(rootDir, "src", "icons.css"), "utf8").replace(/\r\n/g, "\n").trim();
  const iconsBundle = `${header}\n${iconsCss}\n`;
  const iconsLayeredBundle = `${header}\n@layer azurekiln.icons {\n${indentBlock(iconsCss, 2)}\n}\n`;
  const iconsSprite = readFileSync(join(rootDir, "src", "icons.svg"), "utf8").replace(/\r\n/g, "\n");
  const lucideMap = readFileSync(join(rootDir, "src", "lucide-map.json"), "utf8").replace(/\r\n/g, "\n");

  return {
    flatBundle,
    layeredBundle,
    consoleBundle,
    consoleLayeredBundle,
    iconsBundle,
    iconsLayeredBundle,
    iconsSprite,
    lucideMap
  };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const outDir = parseOutDir(process.argv.slice(2));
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
  mkdirSync(outDir, { recursive: true });

  const outputs = [
    ["azurekiln-webui.css", flatBundle],
    ["azurekiln-webui.layered.css", layeredBundle],
    ["azurekiln-webui-console.css", consoleBundle],
    ["azurekiln-webui-console.layered.css", consoleLayeredBundle],
    ["azurekiln-webui-icons.css", iconsBundle],
    ["azurekiln-webui-icons.layered.css", iconsLayeredBundle],
    ["azurekiln-webui-icons.svg", iconsSprite],
    ["azurekiln-webui-lucide-map.json", lucideMap]
  ];

  for (const [filename, content] of outputs) {
    const outPath = join(outDir, filename);
    writeFileSync(outPath, content, "utf8");
    console.log(`Built ${outPath} (${content.length} bytes)`);
  }
}
