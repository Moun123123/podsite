# Tasks: Modern podcast landing + site (mocked data)

**Input**: Design documents from `/specs/001-i-am-building/` (plan.md, research.md, data-model.md, contracts/, quickstart.md)
**Prerequisites**: Node.js 18+, npm

## Execution Flow (summary)
- Setup project structure and dependencies
- Write failing tests (contracts & integration) first (TDD)
- Implement models and pages to satisfy tests
- Build/export and validate static output
- Polish: responsive styling, accessibility, docs

Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)

---

## Phase 3.1: Setup
- [ ] T001 Initialize project root and repo files
  - Create files: `package.json`, `.gitignore`, `README.md` (minimal)
  - `package.json` must include scripts: `dev`, `build`, `export`, `start`, `lint`.
  - Exact paths:
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\package.json`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\.gitignore`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\README.md`
  - Notes: use Next.js project conventions; do not install packages yet.

- [ ] T002 Install and configure Next.js and dev dependencies
  - Add dependencies and devDependencies to `package.json` and run install
  - Minimum deps: `next`, `react`, `react-dom`
  - Optional but recommended: `typescript`, `eslint`, `prettier`, `tailwindcss`
  - File paths impacted: `package.json` (root)
  - Outcome: `node_modules/` present and `npm run dev` will start next dev server when pages exist.

- [ ] T003 Create base project structure for Next.js (pages, public, data, assets)
  - Create folders and placeholder files:
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\pages\index.js` (landing page placeholder)
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\pages\episodes\index.js` (episodes list placeholder)
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\pages\episodes\[slug].js` (episode detail placeholder)
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\pages\about.js`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\pages\faq.js`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\public\assets\audio\sample.mp3` (placeholder file)
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\public\assets\images\placeholder.jpg`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\data\episodes.json` (empty array or placeholder)
  - These are placeholders; content will be added in implementation tasks.

- [ ] T004 [P] Add linting and formatting configuration
  - Files to add/update: `.eslintrc`, `.prettierrc` in repo root
  - Path examples:
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\.eslintrc.json`
    - `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\.prettierrc`
  - Outcome: `npm run lint` should run (if script added to `package.json`).

---

## Phase 3.2: Tests First (TDD) — MUST write failing tests before implementation
Note: Tests are small and validate static data and page outputs. Use Jest + React Testing Library or simple node scripts that assert files exist in `out/` after export.

- [ ] T005 [P] Contract test: verify `data/episodes.json` schema and length (20)
  - File to create: `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\tests\contract\test_episodes_contract.test.js`
  - Test asserts:
    - `data/episodes.json` exists
    - Parsed JSON is an array of length 20
    - Each item has keys: `id, slug, title, description, excerpt, artwork, duration, publishDate, audio`
  - Mark [P] because this test works on data file only.

- [ ] T006 [P] Integration test: landing page contains featured episode section
  - File: `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\tests\integration\test_landing_feature.test.js`
  - Test behavior:
    - Build and export site to `out/` (or run dev and render server-side snapshot)
    - Load `out/index.html` and assert the featured episode HTML block exists (by CSS id/class or heading text).
  - Mark [P] (test can run independently once build exists).

- [ ] T007 [P] Integration test: episodes page lists 20 episodes
  - File: `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\tests\integration\test_episodes_list.test.js`
  - Test asserts:
    - After build/export, `out/episodes/index.html` contains 20 list items or rendered entries.

- [ ] T008 [P] Integration test: episode detail page shows metadata and audio player
  - File: `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\tests\integration\test_episode_detail.test.js`
  - Test asserts:
    - For a sample slug (e.g., `s1-e01`), `out/episodes/s1-e01/index.html` (or runtime route) includes title, description and `<audio>` tag pointing to a relative `assets/audio` path.

---

## Phase 3.3: Core Implementation (ONLY after tests are failing)
Implement files so tests pass. Follow count/order from data-model.md and contracts.

- [ ] T009 Create `data/episodes.json` with 20 mocked episodes [P]
  - File: `C:\Users\gmoun\OneDrive - Ampol Limited\Documents\Learn\Code\podsite\data\episodes.json`
  - Requirements:
    - 20 objects with slugs `s1-e01`..`s1-e20`
    - `publishDate` ISO strings (e.g., weekly intervals)
    - `audio` path for each: `public/assets/audio/sample.mp3`
    - `artwork` path for each: `public/assets/images/placeholder.jpg` or specific images
  - This can be generated programmatically; include realistic titles and short excerpts.

- [ ] T010 Implement landing page `pages/index.js`
  - File: `pages/index.js`
  - Requirements:
    - Load `data/episodes.json` at build time (getStaticProps) and render the featured episode (first in array) prominently with title, artwork, excerpt and play button that uses `<audio>` with relative path.
    - Include navigation to Episodes, About, FAQ.

- [ ] T011 Implement episodes list page `pages/episodes/index.js`
  - File: `pages/episodes/index.js`
  - Requirements:
    - Render list of 20 episodes from `data/episodes.json` with title, publishDate, duration, excerpt, and link to detail page.

- [ ] T012 Implement episode detail page `pages/episodes/[slug].js`
  - File: `pages/episodes/[slug].js`
  - Requirements:
    - Use getStaticPaths/getStaticProps to generate static pages for each episode slug.
    - Render full metadata and `<audio>` player with `controls`.

- [ ] T013 Implement About and FAQ pages
  - Files: `pages/about.js`, `pages/faq.js`
  - Simple static content from spec; ensure nav works.

- [ ] T014 Add basic styling and responsive layout
  - Files: `styles/globals.css` or Tailwind config
  - Ensure mobile-first responsive layout for landing, episodes list and detail.
  - Verify artwork scales and layout remains readable on small screens.

- [ ] T015 Add fallback artwork and missing-audio handling
  - Implement placeholder image usage and safe audio handling (show disabled player or message if audio path missing).

---

## Phase 3.4: Build, Export & Integration
- [ ] T016 Update `package.json` scripts for build and export
  - Scripts: `dev`: `next dev`, `build`: `next build`, `export`: `next export`, `start`: serve `out/` locally for smoke test

- [ ] T017 Run build & export and validate static output (non-automated, then automated in CI)
  - Steps:
    - Run `npm run build` then `npm run export`
    - Check output directory `out/` exists and contains `index.html`, `episodes/index.html`, `episodes/s1-e01/index.html`, and `assets/` files.

- [ ] T018 [P] Create a simple CI smoke check
  - File: `.github/workflows/ci.yml` (or equivalent)
  - Job: install, build, export, and assert that `out/index.html` exists and `out/episodes/index.html` exists.

---

## Phase 3.5: Polish
- [ ] T019 [P] Add unit tests for key components (landing featured, episode card)
  - Files: `tests/unit/test_landing_component.test.js`, `tests/unit/test_episode_card.test.js`

- [ ] T020 [P] Accessibility and performance checks
  - Run basic axe-core checks or lighthouse snapshot (documented in README)
  - Ensure meta tags (charset, viewport) present in `pages/_document.js` or `pages/_app.js` head

- [ ] T021 [P] Update docs and quickstart
  - File: `README.md` (root) and `specs/001-i-am-building/quickstart.md` to reflect actual scripts and paths

- [ ] T022 [P] Final visual polish: spacing, typography, CTA for featured episode
  - Ensure site meets the "sleek" visual requirement from spec; update CSS/Tailwind tokens as needed

- [ ] T023 Release prep: ensure license and deploy notes
  - Add `LICENSE` if needed, and short deploy notes in `README.md` (how to upload `out/` to static host)

---

## Dependencies and ordering notes
- Setup tasks (T001-T004) must finish before tests (T005-T008)
- Tests (T005-T008) must be created and fail before core implementation (T009-T015)
- `data/episodes.json` (T009) should exist before pages rely on it, but tests can be written first to point to expected file
- Build/export (T016-T017) depends on T009-T015
- CI (T018) can run in parallel after build scripts exist
- Polish tasks are parallelizable once core features are present

## Parallel execution example
- Run in parallel: T005, T006, T007, T008 (contract + integration tests generation)
- Run in parallel: T019, T020, T021 once core implementation is present

## Task agent commands (examples)
- To complete T009 (generate data file):
  - Task agent: Create `data/episodes.json` at repo root with 20 objects matching schema in `specs/001-i-am-building/data-model.md`.
- To complete T010 (landing page):
  - Task agent: Update `pages/index.js` to import episodes from `data/episodes.json` in getStaticProps and render featured episode markup with `<audio controls>` pointing to `/assets/audio/sample.mp3`.

---

## Validation checklist (tasks-level)
- [ ] All contract files resulted in contract tests (tests/contract/)
- [ ] data-model entities have tasks (Episode → data/episodes.json)
- [ ] Tests are created before implementation tasks
- [ ] All file paths are explicit in task descriptions

---

Generated by tasks flow for feature: Modern podcast landing + site (mocked data)
