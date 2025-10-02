# Phase 1 — Data Model

## Entities

### Episode
Represents a single podcast episode used by the static site.

Fields:
- id: string (UUID or simple numeric string, unique)
- slug: string (format: `s1-eNN`, unique)
- title: string
- description: string (full markdown/HTML allowed)
- excerpt: string (short text, ~140 chars)
- artwork: string (relative asset path, e.g., `assets/images/e01.jpg`)
- duration: string (format `mm:ss`)
- publishDate: string (ISO 8601, e.g., `2025-10-01`)
- audio: string (relative asset path, e.g., `assets/audio/sample.mp3`)

Storage:
- Single JSON file located at `data/episodes.json` containing an array of 20 episode objects.

Validation rules:
- `slug` unique
- `title` non-empty
- `publishDate` parsable as ISO date
- `audio` and `artwork` point to existing files; build step should warn if missing but not fail the build.

*** End of data-model.md
