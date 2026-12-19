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

  const layerDecl = `@layer ${layers.map((l) => `azurekiln.${l.name}`).join(", ")};\n`;
  const layeredBundle =
    header +
    "\n" +
    layerDecl +
    sources
      .map((item) => `\n@layer azurekiln.${item.name} {\n${indentBlock(item.css, 2)}\n}\n`)
      .join("");

  return { flatBundle, layeredBundle };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const outDir = parseOutDir(process.argv.slice(2));
  const { flatBundle, layeredBundle } = generateBundles();
  mkdirSync(outDir, { recursive: true });
  const flatPath = join(outDir, "azurekiln-webui.css");
  const layeredPath = join(outDir, "azurekiln-webui.layered.css");
  writeFileSync(flatPath, flatBundle, "utf8");
  writeFileSync(layeredPath, layeredBundle, "utf8");
  console.log(`Built ${flatPath} (${flatBundle.length} bytes)`);
  console.log(`Built ${layeredPath} (${layeredBundle.length} bytes)`);
}
