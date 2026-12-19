# Changelog

All notable changes to `@azurekiln/webui` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
