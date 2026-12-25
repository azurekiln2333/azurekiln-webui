# Changelog

All notable changes to `@azurekiln/webui` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.ak-route-fade` for plain HTML: put it on each page panel and toggle `hidden`; the entering panel fades in and rises via `@starting-style`, with no script needed. Browsers without `@starting-style` switch instantly.

### Changed

- `ak-route-fade-*` is now visible: a quick fade-out followed by a fade-in with a 10px rise. Class names, `--ak-motion-page`, and the total `mode="out-in"` duration are unchanged.
- Sidebar nav items ease their background, text, and icon color over `--ak-motion-shell` when the selection changes.
- Redrew the `sidebar-collapse` and `sidebar-expand` icons as a rounded panel without the arrow: a filled left column while the sidebar is open, an outlined one while it is collapsed.
- Preview page switching uses `.ak-route-fade`.

## [0.2.0] - 2026-12-20

### Added

- Optional built-in solid icon pack (112 icons on a 24px grid matching `azurekiln-gateway-checkin` style, covering 100% of `gateway-checkin` and `komodo-panel` icon needs), generated from a single source (`scripts/icons-data.mjs`):
  - `src/icons.css`: pure CSS `mask-image` icons (`.ak-ico.ak-ico-*`) inheriting `currentColor` with auto-sizing inside buttons, nav items, and badges.
  - `src/icons.layered.css`: `@layer azurekiln.icons` entrypoint.
  - `src/icons.svg`: matching SVG sprite sheet (`#ak-*`).
  - `src/lucide-map.json`: `LucideName -> ak-ico` mapping JSON for automated migration from `lucide-vue-next`.
- External icon adapters in `src/base.css` for `.ak-icon*` (Lucide / inline SVG) and `.material-symbols-outlined` (aligned sizes, active-nav `FILL 1`, and optional `data-ak-icon-font="pending"` FOUT guard).
- Interactive icon browser in `preview/` with category stat chips, Lucide alias + keyword search, size selector, and one-click CSS/SVG snippet copy.
- Optional console primitives module (`src/console.css`, `src/console.layered.css`) and `--ak-chart-*` semantic tokens:
  - Embedded table/card progress bars (`.ak-inline-progress`, `.ak-progress.is-sm|md|lg`), metric meters (`.ak-meter`), color-tinted `.ak-tag`, and `.ak-info-card`.
  - Thin-ring SVG Donut (`.ak-donut`) and Line chart (`.ak-line-chart`) primitives.
  - Log viewer (`.ak-log-viewer`), Monaco editor frame (`.ak-editor-frame`), Terminal frame (`.ak-terminal-frame`), Omni search spotlight (`.ak-omni-*`), sticky config save bar (`.ak-save-bar`), responsive config items (`.ak-config-item`), and reveal-once secret box (`.ak-reveal-once`).
- Automatic mirror workflow (`.github/workflows/mirror.yaml`) to sync `main` and SemVer tags to `azurekilnn/azurekiln-webui` when `MIRROR_TOKEN` is configured.
- Release bundle outputs for `azurekiln-webui-console.css`, `azurekiln-webui-console.layered.css`, `azurekiln-webui-icons.css`, `azurekiln-webui-icons.layered.css`, `azurekiln-webui-icons.svg`, and `azurekiln-webui-lucide-map.json`.

### Fixed

- Preview server root route (`/`) now redirects cleanly to `/preview/` so relative module and asset paths resolve reliably.

## [0.1.0] - 2026-12-20

### Added

- Layered pure CSS architecture under `src/`:
  - `tokens.css`: blue-white MD3 tokens, brand override variables, and dual dark-mode declarations (`prefers-color-scheme` + `[data-theme]`).
  - `base.css`: low-specificity `:where()` defaults, typography, thin blue-gray scrollbars, and minimal helpers.
  - `layout.css`: new-api style inset sidebar shell, smooth desktop collapse animation (`236px` -> `68px` without `display: none`), collapsed rail tooltips, mobile drawer, first-paint `.ak-no-anim` guard, and login/boot surfaces.
  - `components.css`: buttons (including two-click armed confirmation), form controls, checkboxes, switches and switch rows, clickable stat chips, dashed filter selects, segmented view toggles, tables with sorting/pagination/empty/skeleton, card and list view switching, centered blurred dialogs (mobile bottom sheet, protected 16px corners, no `scrollbar-gutter: stable` offset), badges, alerts/notes, toasts, tabs, dropdown menus, key-value facts, and code blocks.
  - `transitions.css`: framework-agnostic transition primitives with `prefers-reduced-motion` support.
  - `index.css` and `layered.css` (`@layer azurekiln.*`) entrypoints.
- Zero-dependency interactive showcase and theme preview under `preview/`.
- Zero-dependency static verification (`scripts/check.mjs`), single-file bundler (`scripts/build.mjs`), and preview server (`scripts/preview-server.mjs`).
- GitHub Actions CI (`ci.yaml`) and SemVer tag release (`release.yaml`) workflows.
