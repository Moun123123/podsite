# Phase 0 — Research

Decision: Use Next.js static export (next export) to produce a fully static site.

Rationale:
- Next.js static export is familiar to many frontend developers and produces a `out/` folder suitable for static hosts (Netlify, Vercel static, S3). It supports static generation (SSG) and client-side navigation without a server runtime.
- The user specified Next.js and static site configuration; static export aligns with "no databases" and mocked data embedded in the repo.

Alternatives considered:
- Using a simpler static site generator (e.g., Eleventy, Hugo): smaller toolchain, but the user explicitly chose Next.js.
- Using a SPA bundler (Vite + React): faster dev iteration but requires additional routing approach; Next.js provides page routing and good defaults.

Decisions:
- Use Next.js 14+ (assume generic Next.js SSG capabilities). Implement pages under `pages/` or `app/` depending on project starter choice; `pages/` is the safer default for static export.
- Use `data/episodes.json` for mocked episodes. Keep an `assets/` folder for images and a single sample `assets/audio/sample.mp3`.
- Build output: `out/` (Next.js `next export`) or `dist/` if opting to align with constitution; we will document both in quickstart and output `out/` by default.

Risks and mitigations:
- Next.js versions may vary in behavior; lock to a recent stable version in `package.json` and document the version.
- Static export limits some Next.js features (middleware, SSR); avoid those features in the implementation.

Research output:
- Implementation approach selected and risks documented.

*** End of research.md
