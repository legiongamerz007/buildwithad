# BuildWithAD

Studio site — **https://buildwithad.dev**

Positioning (Dec 2026): **I get AI-built apps ready for real users.** Fix and launch AI-built apps, build web and mobile apps, automate repetitive jobs. Shopify, games and AR sit in one small "I've also built" section.

## Local

```bash
cd "/Volumes/Data/Personal Data/buildwithad"
npm install
npm run dev
```

## Deploy

```bash
npm run build
git add -A && git commit -m "Your message" && git push origin main
```

GitHub Pages rebuilds from `main` → `buildwithad.dev`.

## Routes

| Path | Purpose |
|------|---------|
| `/` | Promise, before/after fixes, products, services |
| `/work`, `/work/:slug` | Case studies (`src/data/caseStudies.js`) |
| `/experience` | Career page for recruiters (`src/data/career.js`) |
| `/services` | Three services and how it works |
| `/about` | Adeel's story |
| `/contact` | Email form |
| `/prospects/:slug` | Unlisted outreach previews, by link only. The full list shows in `npm run dev`. |
| `/giltlane`, `/ship-lock` | Separate pitch pages (unchanged) |

Page titles, descriptions and old-address redirects live in `src/data/pages.js`.

## Research

Market notes and rebuild brief:

- `reports/BuildWithAD market positioning.md`
- `research_notes/BuildWithAD market positioning/`
