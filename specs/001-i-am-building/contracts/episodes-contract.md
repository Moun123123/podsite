# Contracts — Episodes (static data contract)

This project is static; contracts describe expected data shapes used by the frontend and for validation tests.

## GET /data/episodes.json
Response: 200
Body: JSON array of Episode objects

Episode object schema
- id: string
- slug: string
- title: string
- description: string
- excerpt: string
- artwork: string (relative path)
- duration: string (mm:ss)
- publishDate: string (ISO 8601)
- audio: string (relative path)

Validation expectations:
- Array length: 20
- Each object's `slug` unique
- `publishDate` parseable

*** End of episodes-contract.md
