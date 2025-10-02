# podsite — Constitution (minimal)

Purpose: capture the bare minimum rules and required files for a static web app created from the project template so contributors and automation have a single source of truth.

## Minimal Requirements

- Required files and folders:
  - `index.html` — single-page entry (or `index.html` + additional HTML pages if multi-page).
  - `assets/` — images, fonts, and other static assets.
  - `css/` or `styles/` — compiled CSS or source styles (e.g. `styles/main.css`).
  - `js/` or `scripts/` — JavaScript build output (or `src/` if source files and a build step exist).
  - `dist/` (or `build/`) — production build output (what gets deployed).
  - `package.json` (optional but recommended) — lists dev scripts and build dependencies.
  - `README.md` — short instructions to run, build and deploy the site.

## Development & Build

- Dev server: provide a simple dev script (example `npm run dev` or `pnpm dev`) that serves `index.html` with live reload.
- Build script: provide `npm run build` (or equivalent) that produces a production-ready `dist/` folder.
- Keep default build output static — no server-side runtime required.

## Hosting

- The produced `dist/` folder must be fully static and compatible with common static hosts (GitHub Pages, Netlify, Vercel, S3 + CloudFront, or any static file server).
- Use relative paths where possible so `index.html` can be served from a subpath.

## Accessibility & Security (minimum)

- Ensure `index.html` includes a charset and viewport meta tags:
  - `<meta charset="utf-8">`
  - `<meta name="viewport" content="width=device-width,initial-scale=1">`
- Use secure defaults for third-party resources (https) and avoid embedding secrets in source code.
- Prefer Content-Security-Policy via host configuration or a meta tag when possible; if not set, document the reason in `README.md`.

## Testing & QA (minimum)

- Manual smoke test steps in `README.md`: build locally, serve `dist/`, verify index loads, assets load, and console is free of errors.
- Optional: a single automated check (CI) that builds the site and verifies `index.html` exists in `dist/` and build exit code is zero.

## License & Attribution

- Include project license file (`LICENSE` or `LICENSE.md`) or a short license note in `README.md`.

## Governance & Changes

- This document is authoritative for what the template requires. Small amendments (typos, clarifications) may be applied directly; structural changes (adding/removing required files or changing the build contract) should be made by updating this file and calling out the version/date in the header.

**Version**: 1.0.0 | **Ratified**: 2025-10-01 | **Last Amended**: 2025-10-01