# Quickstart — Modern Podcast (Next.js static)

Prerequisites
- Node.js 18+ installed
- npm (or pnpm/yarn) installed

Install
1. Install dependencies:
   ```powershell
   npm install
   ```

Development
1. Start dev server (Next.js):
   ```powershell
   npm run dev
   ```
2. Open http://localhost:3000 to view the site.

Build (static export)
1. Build and export:
   ```powershell
   npm run build
   npm run export
   ```
2. The static output will be in `out/` (or `dist/` if configured). Serve `out/` with any static server.

Test quick checks
- Verify `out/index.html` exists after export.
- Verify `/episodes` contains 20 items in the exported HTML or that client-side rendering displays 20 items.

Notes
- Data is embedded locally in `data/episodes.json` and media under `assets/`.

*** End of quickstart.md
