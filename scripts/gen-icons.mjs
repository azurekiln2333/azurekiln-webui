import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ICONS } from "./icons-data.mjs";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(rootDir, "src");

function buildSvgMarkup(paths) {
  const pathTags = paths.map((d) => `<path d='${d}'/>`).join("");
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='#000' fill-rule='evenodd' clip-rule='evenodd'>${pathTags}</svg>`;
}

function encodeSvgDataUri(svg) {
  return `url("data:image/svg+xml,${svg
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")}")`;
}

export function renderIconsCss() {
  const header = `/*
 * @azurekiln/webui — Solid Icon Pack (24px grid, gateway-checkin style)
 *
 * Generated from scripts/icons-data.mjs via \`npm run gen:icons\`.
 * Pure CSS mask-image icons: zero font downloads, inherits \`currentColor\`
 * seamlessly across light/dark themes and custom brand overrides.
 *
 * Usage:
 *   <i class="ak-ico ak-ico-search" aria-hidden="true"></i>
 *   <i class="ak-ico ak-ico-loader ak-spin" aria-hidden="true"></i>
 *   Sizes: default 16px | .is-sm 14px | .is-lg 20px | .is-xl 24px
 */

.ak-ico {
  display: inline-block;
  width: var(--ak-ico-size, 16px);
  height: var(--ak-ico-size, 16px);
  flex: none;
  vertical-align: middle;
  background-color: currentColor;
  -webkit-mask-image: var(--ak-ico);
  mask-image: var(--ak-ico);
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}

.ak-ico.is-sm { --ak-ico-size: 14px; }
.ak-ico.is-md { --ak-ico-size: 16px; }
.ak-ico.is-lg { --ak-ico-size: 20px; }
.ak-ico.is-xl { --ak-ico-size: 24px; }

.ak-nav-icon .ak-ico,
.ak-icon-btn .ak-ico {
  --ak-ico-size: 20px;
}

.ak-icon-btn.is-sm .ak-ico,
.ak-btn .ak-ico {
  --ak-ico-size: 16px;
}

.ak-btn.is-sm .ak-ico,
.ak-badge .ak-ico {
  --ak-ico-size: 14px;
}
`;

  const rules = ICONS.map((icon) => {
    const uri = encodeSvgDataUri(buildSvgMarkup(icon.paths));
    return `.ak-ico-${icon.name} { --ak-ico: ${uri}; }`;
  }).join("\n");

  return `${header}\n${rules}\n`;
}

export function renderIconsLayeredCss() {
  return `/*
 * @azurekiln/webui — Layered Solid Icon Pack (@layer azurekiln.icons)
 */

@layer azurekiln.icons;

@import "./icons.css" layer(azurekiln.icons);
`;
}

export function renderIconsSpriteSvg() {
  const symbols = ICONS.map((icon) => {
    const pathTags = icon.paths
      .map((d) => `    <path d="${d}" />`)
      .join("\n");
    return `  <symbol id="ak-${icon.name}" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd">\n${pathTags}\n  </symbol>`;
  }).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}\n</svg>\n`;
}

export function renderLucideMapJson() {
  const entries = [];
  for (const icon of ICONS) {
    for (const lucideName of icon.lucide || []) {
      entries.push([lucideName, icon.name]);
    }
  }
  entries.sort((a, b) => a[0].localeCompare(b[0]));
  return JSON.stringify(Object.fromEntries(entries), null, 2) + "\n";
}

export function renderIconsCatalogJson() {
  const items = ICONS.map(({ name, category, lucide, keywords }) => ({
    name,
    category,
    lucide: lucide || [],
    keywords
  }));
  return JSON.stringify(items, null, 2) + "\n";
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const cssPath = join(srcDir, "icons.css");
  const layeredPath = join(srcDir, "icons.layered.css");
  const spritePath = join(srcDir, "icons.svg");
  const lucideMapPath = join(srcDir, "lucide-map.json");
  const catalogPath = join(rootDir, "preview", "icons-catalog.json");

  writeFileSync(cssPath, renderIconsCss(), "utf8");
  writeFileSync(layeredPath, renderIconsLayeredCss(), "utf8");
  writeFileSync(spritePath, renderIconsSpriteSvg(), "utf8");
  writeFileSync(lucideMapPath, renderLucideMapJson(), "utf8");
  writeFileSync(catalogPath, renderIconsCatalogJson(), "utf8");

  console.log(
    `Generated ${ICONS.length} solid icons -> src/icons.css, src/icons.layered.css, src/icons.svg, src/lucide-map.json, preview/icons-catalog.json`
  );
}
