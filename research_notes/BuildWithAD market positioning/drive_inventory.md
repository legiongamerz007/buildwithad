# Drive Inventory — Adeel Ahmad Technical Work

**Purpose:** Artifact-based portfolio market positioning for BuildWithAD.  
**Sources:** `/Volumes/Data/Personal Data/`, `/Volumes/Data/Cursor Projects/`, `/Volumes/Data/ARVO/`, `/Volumes/Data/arvo-ai-tournament/`, plus documented site data in `buildwithad/src/data/`.  
**Method:** On-disk code, READMEs, package manifests, Unity projects, deploy notes — not LinkedIn claims alone.  
**Inventory date:** 2026-11-20.

---

## Executive snapshot

| Area | On-disk strength | Portfolio proof quality |
|------|------------------|-------------------------|
| Shopify / ecommerce storefronts | Documented 24+ projects + screenshots on BuildWithAD | **High** — live URLs + screenshot gallery |
| Own products (GlycoRange, Nexabelle, ScanEdit lineage) | Full repos + deploy docs + live domains | **High** |
| Client SaaS (Interview Savvy) | Large FE/BE monorepo, production Vercel URL, multiple worktrees | **High** (client work — ask before public case study) |
| ARVO EdTech / AI agents / CMS | Substantial BitBucket clones (agents, CMS, chatbot, games dashboard) | **Medium** — employer IP; leadership + delivery story, limited public demos |
| Unity / HTML5 games | Multiple shipped client games + AssetFactory portal games | **Medium–High** — archives + playable HTML5; few public store links on disk |
| Hardware / IoT (Hauz) | Firmware + BOM + operator app | **Low** for portfolio until prototype photos / demo |
| Experiments (avatars, compressors, Chrome ext) | Small but real | **Low–Medium** — demos / GitHub |

---

## Already documented (BuildWithAD site data)

### From `linkedinProfile.js`
- **Role:** Associate Engineering Manager @ ARVO (Punjab Group); prior PM @ Tower Technologies; Lead Engineer @ Tkxel; SE @ Broadstone / Study Smart.
- **Key projects named:** AI-Driven SDLC Automation, Arvo Education Press (AEP), PGC Teacher App, Nitro League, Parsl.
- **Skills claimed:** Unity/Unreal/C#, Next.js/RN/TS, AR, AI, Shopify/Liquid, Jira, Vercel/Fly.io.
- **Stats:** 7+ yrs, 8+ team, 24+ Shopify, 14 live stores, 1,000+ game integrations.

### From `siteData.js` — own products
| Product | Status (site) | Stack (site) |
|---------|---------------|--------------|
| Ship Lock | Live · $19 | Gumroad field manual |
| GlycoRange | Live | Next.js · Fly.io · Expo |
| GDDforge | MVP | Next.js · OpenAI · Lemon Squeezy |
| Playforge | MVP | Next.js · Canvas/WebGL |
| Life Hub | Building | Next.js · SQLite |
| Nexabelle / GlowGuard | Planning | Shopify · PK |
| FileDesk | Planned | Next.js · WASM |

### From `portfolioData.js` — Shopify + GlycoRange
- **14+ live store URLs** (US/UK/DE/NL) + theme-only entries without URLs.
- Screenshots under `public/assets/portfolio/` (~26 images).
- GlycoRange listed as web-app: `https://www.glycorange.com`.

### Agency site
- **Path:** `/Volumes/Data/Personal Data/buildwithad`
- **Live:** https://buildwithad.dev
- **Stack:** React + Vite + Tailwind + Three.js (marketing site evolved from static HTML).

---

## A. Personal Data projects

### 1. AAAEducation
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/AAAEducation/aaaeducation-web` |
| **What** | Marketing site for AAA Educational Consultancy (UK) — study-abroad destinations, courses, inquire/contact flows, SEO structured data targeting `aaaeducation.com`. |
| **Stack** | React, TypeScript, Vite, Tailwind, react-router-dom |
| **Tags** | web-app, edtech, other (lead-gen consultancy site) |
| **Proof** | Client-style site; SEO points at `https://www.aaaeducation.com`. Dist build present. |
| **Maturity** | **MVP / client site** (Aug–Nov 2025 activity); not clearly owned brand. |

---

### 2. DinoGames
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/DinoGames` |
| **What** | Unity 3D game project (product name `DinoGames`) with Malbers Animations, Cinemachine, AI Navigation, TextMesh Pro. |
| **Stack** | Unity, C#, Malbers animal controller ecosystem |
| **Tags** | games |
| **Proof** | Full Unity project + Library (local only). No store URL on disk. |
| **Maturity** | **Abandoned / archived** (last touched ~Oct 2024). |

---

### 3. DripMarbleRun (FE)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/DripMarbleRun(FE)/game-fe` |
| **What** | Unity client for “Drip Marble Run” (company: Ammag Technologies). GitLab origin `gitlab.ammag.tech/drip-marble/game-fe`. Includes ThirdWeb SDK login project files (Web3/NFT lean). |
| **Stack** | Unity, C#, ThirdWeb SDK |
| **Tags** | games, ecommerce (Web3/NFT adjacent) |
| **Proof** | Client work artifact; remote GitLab. No public play URL found. |
| **Maturity** | **Client archive** (~May–Jun 2024). |

---

### 4. MJ Optima Run (Germany)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/MJ Optima Run (Germany)` |
| **What** | Commercial 2D platformer “MJ OPTIMA RUN” for MJ Geruest (Germany). Built on MoreMountains Corgi Engine. Includes huge publishing asset zips and PC build archives. |
| **Stack** | Unity, Corgi Engine, Cinemachine; publishing assets folder |
| **Tags** | games |
| **Proof** | Strong client deliverable (zips, publishing assets). Store/Steam link not in folder names. |
| **Maturity** | **Shipped / archived** (2023–early 2024 archives). Portfolio-worthy with screenshots + client attribution. |

---

### 5. Mathnopoly (USA)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/Mathnopoly (USA)` |
| **What** | Unity math/edutainment game “Mathnopoly” (company: Legion). Multiple copies including WebGL build project. |
| **Stack** | Unity, C#, WebGL target, LeanTouch, GLTFUtility |
| **Tags** | games, edtech |
| **Proof** | Full Unity + WebGL project trees. US client positioning from folder name. |
| **Maturity** | **Client archive** (Apr–Jun 2024). Good case-study candidate if playable WebGL can be hosted. |

---

### 6. MetaHumanAI
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/MetaHumanAI` |
| **What** | Three.js 3D avatar scene with AI speech / lip sync (ElevenLabs). GLB avatar + HDR environments. |
| **Stack** | Three.js, Vite, ElevenLabs API |
| **Tags** | AI-agents, chatbot, web-app, other (3D avatar demo) |
| **Proof** | Local demo + README; screenshots (environment images). No production URL. |
| **Maturity** | **Experiment / demo** (Aug–Sep 2025). Related to SpeakingAIHuman. |

---

### 7. PNGCompressionWebApp
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/PNGCompressionWebApp` |
| **What** | Single-file “Smart Image Compressor” browser tool (aligns with planned FileDesk product). |
| **Stack** | Vanilla HTML/CSS/JS |
| **Tags** | web-app |
| **Proof** | Single `index.html`. |
| **Maturity** | **Experiment** (Aug 2025). |

---

### 8. Refreshly
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/Refreshly` |
| **What** | Chrome MV3 extension “Refreshly – Auto Refresh Tool by buildwithad” — scheduled/random page refresh, free. |
| **Stack** | Manifest V3, content scripts, service worker |
| **Tags** | automation, other (browser extension) |
| **Proof** | Brand-aligned; Chrome Web Store publish status unknown on disk. |
| **Maturity** | **MVP** (Oct 2025). |

---

### 9. SpeakingAIHuman
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/SpeakingAIHuman` |
| **What** | Polished Three.js speaking avatar: morph targets, lip sync from audio analysis, emotion presets, studio lighting, glassmorphism UI. |
| **Stack** | Three.js, Vite |
| **Tags** | AI-agents, chatbot, web-app |
| **Proof** | Strong README + complete app; local only. |
| **Maturity** | **Experiment / demo** (Aug 2025). Portfolio “interactive demo” candidate. |

---

### 10. buildwithad
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/buildwithad` |
| **What** | Agency marketing site + Shopify portfolio gallery + research notes for market positioning. |
| **Stack** | React, Vite, Tailwind, lucide-react, Three.js; GitHub Pages → buildwithad.dev |
| **Tags** | web-app, shopify (portfolio of), ecommerce |
| **Proof** | **Live URL** + screenshot assets. |
| **Maturity** | **Live**. |

---

### 11. expenses
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Personal Data/expenses` |
| **What** | Personal expense tracker: multi-account (Pakistani banks), calendar view, recurring txns, PKR/USD/EUR. |
| **Stack** | Flask + SQLite backend; React/Next.js + Tailwind frontend (per README) |
| **Tags** | web-app |
| **Proof** | Local app + DB; internal tool. |
| **Maturity** | **MVP / personal** (Jul 2025). |

---

## B. Cursor Projects

### 12. AssetFactory
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/AssetFactory` |
| **What** | Monorepo of 10 portal-ready HTML5 games (TipTower, PrimeGrid, InkTrail, …) with ads contracts for GameDistribution/Coolmath/itch; current focus game **Ballast** (harbor CoM). Games-first product factory. |
| **Stack** | npm workspaces, Vite HTML5/Canvas games, Playwright |
| **Tags** | games, edtech (math/puzzle titles), web-app |
| **Proof** | Playable local builds; portal zip pipelines. Public portal accounts placeholders. |
| **Maturity** | **MVP / active productization** (Aug 2025). Aligns with GDDforge/Playforge narrative. |

---

### 13. EducationManagementSystem (EduVerse)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/EducationManagementSystem` |
| **What** | Multi-tenant Education Management System: orgs, campuses, students, teachers; admin/teacher/student portals + mobile. |
| **Stack** | .NET 10 / ASP.NET Core / EF Core / CQRS / PostgreSQL; React 19 + Vite + Ant Design + TanStack Query + Zustand; Expo RN mobile; Docker + Redis |
| **Tags** | edtech, CMS, web-app, mobile |
| **Proof** | Substantial architecture README + docker-compose. Overlaps thematically with ARVO Campus CMS. |
| **Maturity** | **MVP / scaffold–mid** (Jun–Jul 2025). Strong capability proof for CMS claims. |

---

### 14. GlycoRange
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/GlycoRange` |
| **What** | Diabetes / glucose wellness tracker (Type 2 & prediabetes): logging, AI lab reports, Urdu+English, reversal-focused positioning. |
| **Stack** | Express + SQLite + JWT (API on Fly.io); Next.js 16 + React 19 (web on Vercel); Expo RN mobile (EAS configured, not store-live as of Jun 2026 status doc) |
| **Tags** | health, web-app, mobile, AI-agents |
| **Proof** | **Live:** https://www.glycorange.com , https://api.glycorange.com ; social handles; detailed PROJECT-STATUS.md |
| **Maturity** | **Live** (web+API); mobile pre-store. **Top portfolio product.** |

---

### 15. Health Related / DesiPlate
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/Health Related/Untitled` |
| **What** | “DesiPlate” — B2B OS for desi nutritionists: branded portals, intake → N-day plans, JazzCash/bank payment proof unlock, tracking, motivations. |
| **Stack** | Next.js, Prisma (SQLite/Neon), NextAuth, OpenAI, Stripe, Recharts, Vercel Blob, PDF |
| **Tags** | health, web-app, ecommerce (payments), AI-agents |
| **Proof** | Deploy docs for Vercel+Neon; `.vercel` present. Production public URL not confirmed in README. |
| **Maturity** | **MVP** (Aug 2025). Strong PK market vertical product. |

---

### 16. Meeting Agent
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/Meeting Agent` |
| **What** | In-person meeting AI: live multilingual captions (EN/Urdu/Punjabi), speaker ID, notes/actions/decisions, whiteboard photo understanding, role-specific minutes. Swappable providers + eval harness. |
| **Stack** | Next.js web; ElevenLabs/Soniox/Gemini/Claude/OpenAI-compatible; sherpa-onnx voice matching; eval/ suite |
| **Tags** | AI-agents, automation, chatbot |
| **Proof** | Phase 0 POC with docs + eval. No public SaaS URL. |
| **Maturity** | **Experiment / MVP POC** (Nov 2025). Differentiated AI capability story. |

---

### 17. NetworkControlling
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/NetworkControlling` |
| **What** | Home network dashboard: device discovery, vendor DB, mDNS names, DNS-proxy activity (apps/sites), blocking, bedtime schedules. |
| **Stack** | Node.js server, local web UI |
| **Tags** | automation, web-app, other |
| **Proof** | Personal infra tool; thorough README. |
| **Maturity** | **MVP / personal** (Nov 2025). |

---

### 18. NexabellePharma
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/NexabellePharma` |
| **What** | Pharma/derma DTC brand stack: storefront + admin + permanent packaging QR resolver (`/q/{slug}`), orders, JazzCash/Easypaisa, WhatsApp webhooks, Resend email. Domains planned: nexabellepharma.com. |
| **Stack** | Next.js FE (Prisma, Vercel Blob, PDF, Framer Motion); Hono BE; Neon Postgres; Vercel |
| **Tags** | ecommerce, health, web-app |
| **Proof** | **Live staging:** https://nexabelle-pharma.vercel.app (+ admin). Custom domain DNS documented. |
| **Maturity** | **Live MVP** (Jul–Nov 2025). Family brand + QR permanence is a sharp case study. Related to ScanEdit concept. |

---

### 19. Personal (Life Hub)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/Personal` |
| **What** | Personal command center: LinkedIn/Meta OAuth, finance/ventures context, local SQLite, Cursor export sync. |
| **Stack** | Next.js, better-sqlite3, OpenAI, pdf-parse |
| **Tags** | web-app, automation |
| **Proof** | Local-only privacy app. |
| **Maturity** | **Building / MVP** (matches siteData Life Hub). |

---

### 20. ScanEdit
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/ScanEdit` |
| **What** | Dynamic QR SaaS: print once, edit destination later. Marketing + dashboard + guest builder; Stripe billing; analytics. |
| **Stack** | Turborepo; Next.js 15 FE; Hono API; Prisma/PostgreSQL; Zod; Stripe; Resend; QR PNG/SVG |
| **Tags** | web-app, ecommerce (SaaS), automation |
| **Proof** | Marketing claim `scanedit.io` in README; monorepo complete. Domain live status not re-verified here. |
| **Maturity** | **MVP** (Jul 2025). Concept reused in Nexabelle packaging QRs. |

---

### 21. TV_customization
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/TV_customization` |
| **What** | Android TV debloat / custom launcher / performance scripts + screenshots. |
| **Stack** | Shell scripts, Android ADB workflows |
| **Tags** | automation, other |
| **Proof** | Screenshots folder. Personal hack. |
| **Maturity** | **Experiment**. |

---

### 22. Water Testing (Hauz)
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/Water Testing` |
| **What** | Pakistan overhead-tank monitor: level, pump automation, TDS, turbidity, flow, dry-run lock. Home IoT product “Hauz”. |
| **Stack** | ESP32 / PlatformIO firmware; MQTT; React+Vite operator app (`hauz-app`); hardware BOM/schematics |
| **Tags** | health (water quality-ish), automation, mobile (operator app), other (IoT) |
| **Proof** | Hardware docs + firmware + app; Month-1 self-install framing. |
| **Maturity** | **Experiment / early hardware MVP** (Sep 2025). |

---

### 23. auto dialer
| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/Cursor Projects/auto dialer` |
| **What** | “Automated Calling Platform” project proposal (HTML). No implementation codebase. |
| **Stack** | Proposal only |
| **Tags** | automation, other |
| **Proof** | Proposal document. |
| **Maturity** | **Planning only**. |

---

### 24. Interview Savvy (multiple worktrees)
| Field | Detail |
|-------|--------|
| **Paths** | `interviewsavvytest` (canonical), `is-tamara-urgent`, `is-baseline`, `is-fixes`, `interviewsavvytest-main-review` |
| **What** | AI interview-coaching SaaS: practice formats, Coach Savvy (video/Meet/SMS), skill studio, job hub, org portals, scoring, facial expression baselines. Client/org: Interview Savvy. |
| **Stack** | TanStack Start / React 19 / Tailwind 4 (FE on Vercel); Hono on Cloudflare Workers (BE); Supabase Postgres/Auth/Storage; OpenAI, Tavus, Hume, Google, Twilio, Paddle, Resend, ElevenLabs, Daily.co, MediaPipe |
| **Tags** | AI-agents, chatbot, web-app, edtech |
| **Proof** | **Production:** https://interviewsavvy-web.vercel.app ; live screenshots in review tree; active Nov 2025 worktrees |
| **Maturity** | **Live client product**. Highest-complexity SaaS on disk. Public portfolio needs client permission. |

Empty / non-code folders: `AGENTS`, `Find problems`, `google pixel 6 screen wrekage restore` — skip.

---

## C. ARVO (`/Volumes/Data/ARVO/`)

Employer / Punjab Group engineering. Strong delivery proof; treat as **internal / NDA-sensitive** for public portfolio unless cleared.

### 25. arvo-automations + arvo-automation-backend
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/arvo-automations`, `.../arvo-automation-backend` |
| **What** | Jira PM dashboard + AI story/test-case generation from MOMs; Gherkin stories; webhooks on status transitions; Figma design context; Celery workers; Playwright QA automation hooks. Matches LinkedIn “AI-Driven SDLC Automation”. |
| **Stack** | React FE; FastAPI; MongoDB; Jira Cloud API; OpenAI; Redis/Celery; Playwright |
| **Tags** | AI-agents, automation, edtech (org context) |
| **Proof** | Extensive docs (webhooks, Figma, Gherkin, MCP research). Internal. |
| **Maturity** | **Live / internal production** (actively maintained through 2025–2026). |

---

### 26. arvo-agents / ARVO_AGENTS
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/arvo-agents`, `.../ARVO_AGENTS` |
| **What** | Multi-agent platform: Generator / Builder / Executor services (story, testcase, QA agents). Dockerized FastAPI agents + FE. |
| **Stack** | FastAPI, OpenAI, Supabase, Docker Compose |
| **Tags** | AI-agents, automation |
| **Proof** | Architecture README; staging scripts. |
| **Maturity** | **MVP → productionizing** (story agent active; others planned). |

---

### 27. arvo-cms + arvo-cms-fe
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/arvo-cms`, `.../arvo-cms-fe` |
| **What** | Multi-tenant Campus Management System: tenant service, identity/auth, core CMS (orgs, campuses, admissions, academics). YARP API gateway. |
| **Stack** | .NET 10 Clean Architecture + CQRS; React FE (MUI, CKEditor, KaTeX, Tailwind) |
| **Tags** | CMS, edtech, web-app |
| **Proof** | Full microservice solution + FE. Enterprise PGC-scale narrative. |
| **Maturity** | **Active enterprise build** (2025–2026). |

---

### 28. arvo-console-fe
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/arvo-console-fe` |
| **What** | Educational Resource Management Platform — training programs, e-learning books, progress. Aligns with AEP / content ops. |
| **Stack** | React 19, Vite, Tailwind v4, Recharts, Motion, Google GenAI, KaTeX |
| **Tags** | edtech, CMS, web-app, AI-agents |
| **Proof** | Requirements + implementation status docs. Mock/localStorage noted in README (may be FE-ahead of BE). |
| **Maturity** | **MVP / in progress**. |

---

### 29. chatbot (ARVO Virtual Teacher)
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/chatbot` |
| **What** | “Arvo Virtual Teacher” — conversational AI with LiveKit realtime audio, Gemini, PDF/doc ingestion, Dialogflow paths, caching/load-test docs. Two chat modes. |
| **Stack** | React, Express, LiveKit agents + Google plugin, Gemini, Supabase, KaTeX, pdf-parse/mammoth |
| **Tags** | chatbot, AI-agents, edtech |
| **Proof** | Large implementation docs; Docker; LiveKit agent Dockerfile. Internal. |
| **Maturity** | **Advanced MVP / internal product**. |

---

### 30. webgamesdashboard
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/webgamesdashboard` |
| **What** | Dashboard hosting/managing multiple React/Unity/AI web games with auto-discovery, admin auth, Netlify/Docker deploy. CRUD docs for AI/Unity games. |
| **Stack** | React, Vite, Three.js / R3F, Framer Motion, Google GenAI, Tailwind, DnD |
| **Tags** | games, edtech, web-app |
| **Proof** | Dist + deploy scripts. Internal EdTech games portal. |
| **Maturity** | **Live / internal**. |

---

### 31. arvo-notificationhub-fe + NotificationHub
| Field | Detail |
|-------|--------|
| **Path** | `.../BitBucket/arvo-notificationhub-fe`, `/Volumes/Data/ARVO/NotificationHub/` |
| **What** | Multi-tenant notification management for EdTech: in-app/push/email, templates (Gemini AI), event scheduling/cron, RBAC. |
| **Stack** | React 19, Vite, TanStack Query, Recharts, TypeScript |
| **Tags** | edtech, CMS, web-app, automation |
| **Proof** | Extensive completion/status reports; architecture docs. |
| **Maturity** | **Mature internal** (completion reports present). |

---

## D. arvo-ai-tournament

| Field | Detail |
|-------|--------|
| **Path** | `/Volumes/Data/arvo-ai-tournament` |
| **What** | Spreadsheet + small Python inspect script for ARVO AI competition teams — not a product. |
| **Tags** | other |
| **Maturity** | **One-off / data**. Skip for portfolio. |

---

## Capability map (artifact-backed claims)

What Adeel can **credibly claim** from artifacts on disk (prefer these over fluff):

### 1. Shopify & DTC ecommerce (strongest public proof)
- 24+ store/theme projects catalogued with screenshots; 14+ live domains in `portfolioData.js`.
- Cross-region: US, UK, DE, NL, FR, PK niches (jewelry, wellness, fashion, health tech).
- **Claim:** “I ship production Shopify storefronts for international DTC brands — theme Liquid work, conversion UX, and store launches — with a public gallery.”

### 2. Full-stack product engineering (own brands)
- **GlycoRange:** production web+API (Vercel + Fly.io), Expo mobile pipeline, OAuth, bilingual UX.
- **Nexabelle Pharma:** storefront/admin/QR permanence/orders on Vercel+Neon.
- **ScanEdit / FileDesk ideas:** SaaS architecture (Hono, Prisma, Stripe, Turborepo).
- **Claim:** “I take products from zero to live hosting (Vercel/Fly/Neon/Cloudflare) including auth, payments, and mobile.”

### 3. AI agents & automation (employer + indie)
- ARVO Jira→stories→test cases with OpenAI/Figma/webhooks/Celery.
- Multi-agent Generator/Builder/Executor platform.
- Virtual Teacher (LiveKit + Gemini).
- Meeting Agent POC (multilingual STT + role minutes).
- Interview Savvy (voice AI coaching stack — client).
- **Claim:** “I design and ship LLM workflow agents that plug into real tools (Jira, Figma, LiveKit, telephony) — not just chat UIs.”

### 4. EdTech & enterprise CMS
- ARVO Campus CMS (.NET microservices + React FE).
- EduVerse EMS (.NET + multi-portal + Expo).
- Console / Notification Hub / Web Games Dashboard.
- LinkedIn AEP / PGC Teacher App as delivery context (less code on this drive for mobile teacher app).
- **Claim:** “I deliver multi-tenant school/campus platforms and EdTech admin consoles at enterprise structure (gateway, identity, tenant DBs).”

### 5. Games (Unity + HTML5)
- Client Unity titles: MJ Optima Run (DE), Mathnopoly (US), Drip Marble Run, DinoGames.
- AssetFactory: 10 portal HTML5 games + Ballast focus.
- ARVO web games dashboard.
- Career narrative of 1,000+ integrations is **employer-scale delivery** (Tower) — not individually invented on this drive.
- **Claim:** “Hands-on Unity (2D platformers, WebGL, mobile) and HTML5 portal games; plus delivery leadership for large game catalogs.”

### 6. Health / wellness vertical
- GlycoRange (diabetes), DesiPlate (nutrition coaches), Nexabelle (derma/pharma), Enhance Hearing (Shopify portfolio), Hauz (water IoT).
- **Claim:** “Repeated shipping in health-adjacent consumer and B2B products (tracker, coach OS, pharma DTC).”

### 7. Modern web stack fluency
- Next.js 15/16, React 19, TanStack Start/Query, Vite, Tailwind 4, Hono, FastAPI, .NET Clean Architecture, Prisma, Supabase, Expo.
- **Claim:** “Polyglot delivery — React/Next and .NET backends, Python AI services, and React Native/Expo when needed.”

### 8. Engineering leadership / PMO (partially artifact)
- Promotion + LinkedIn role; ARVO agent/CMS ownership patterns; Interview Savvy branch discipline / AGENTS.md (client process maturity).
- Drive does **not** prove team size; treat “8+ engineers” as resume-backed, not folder-backed.

### Weaker / do not overclaim from this drive alone
- Unreal Engine (listed in skills; no Unreal project found on scanned paths).
- Metaverse/Nitro League / Parsl / AEP mobile binaries — named in LinkedIn, not present as full repos here.
- Hardware product sales (Hauz) — design docs only.
- Chrome extension store listing (Refreshly) — unpublished status unknown.

---

## Portfolio-worthiness ranking

| Rank | Project | Why | Public-safe? |
|------|---------|-----|--------------|
| 1 | **GlycoRange** | Live own product, health vertical, full stack | Yes |
| 2 | **Shopify portfolio (BuildWithAD)** | Volume + live URLs + screenshots | Yes |
| 3 | **Interview Savvy** | Deep AI SaaS, production | Ask client |
| 4 | **Nexabelle Pharma** | Live DTC + QR + PK payments | Yes (own brand) |
| 5 | **ARVO SDLC Agents / Automations** | Differentiating AI delivery | Employer clearance |
| 6 | **ARVO CMS / EduVerse** | Enterprise EdTech architecture | Employer / anonymized |
| 7 | **MJ Optima Run / Mathnopoly** | Named client Unity games | Client clearance |
| 8 | **AssetFactory / Ballast** | Own games IP + portal pipeline | Yes |
| 9 | **ScanEdit** | Clean SaaS story (QR) | Yes if domain live |
| 10 | **ARVO Virtual Teacher / Meeting Agent** | Voice AI demos | Employer / personal |
| — | DesiPlate | Strong PK vertical MVP | Yes when URL confirmed |
| — | SpeakingAIHuman | Nice interactive demo | Yes |
| — | Hauz | Unique IoT story later | After hardware photos |

---

## Suggested market positioning (from artifacts)

**Primary wedge (public):**  
“BuildWithAD — Shopify & product engineering for DTC + health/edtech founders, with proof from live stores and own products (GlycoRange, Nexabelle).”

**Secondary wedge (B2B / higher ticket):**  
“AI workflow agents and multi-tenant EdTech platforms — the same systems I ship inside ARVO (Jira SDLC automation, campus CMS, virtual teacher).”

**Avoid leading with:** generic “full-stack developer” without the Shopify volume + GlycoRange live proof; avoid Unreal/metaverse claims without artifacts on this drive.

---

## Catalog index (quick reference)

| Name | Absolute path | Tags | Maturity |
|------|---------------|------|----------|
| AAAEducation | `/Volumes/Data/Personal Data/AAAEducation` | web-app, edtech | MVP |
| DinoGames | `/Volumes/Data/Personal Data/DinoGames` | games | abandoned |
| DripMarbleRun | `/Volumes/Data/Personal Data/DripMarbleRun(FE)` | games | client archive |
| MJ Optima Run | `/Volumes/Data/Personal Data/MJ Optima Run (Germany)` | games | shipped archive |
| Mathnopoly | `/Volumes/Data/Personal Data/Mathnopoly (USA)` | games, edtech | client archive |
| MetaHumanAI | `/Volumes/Data/Personal Data/MetaHumanAI` | AI, web-app | experiment |
| PNGCompressionWebApp | `/Volumes/Data/Personal Data/PNGCompressionWebApp` | web-app | experiment |
| Refreshly | `/Volumes/Data/Personal Data/Refreshly` | automation | MVP |
| SpeakingAIHuman | `/Volumes/Data/Personal Data/SpeakingAIHuman` | AI, web-app | experiment |
| buildwithad | `/Volumes/Data/Personal Data/buildwithad` | web-app, shopify | live |
| expenses | `/Volumes/Data/Personal Data/expenses` | web-app | personal MVP |
| AssetFactory | `/Volumes/Data/Cursor Projects/AssetFactory` | games | MVP |
| EduVerse EMS | `/Volumes/Data/Cursor Projects/EducationManagementSystem` | edtech, CMS, mobile | MVP |
| GlycoRange | `/Volumes/Data/Cursor Projects/GlycoRange` | health, web-app, mobile | live |
| DesiPlate | `/Volumes/Data/Cursor Projects/Health Related/Untitled` | health, web-app | MVP |
| Meeting Agent | `/Volumes/Data/Cursor Projects/Meeting Agent` | AI-agents | POC |
| NetworkControlling | `/Volumes/Data/Cursor Projects/NetworkControlling` | automation | personal MVP |
| NexabellePharma | `/Volumes/Data/Cursor Projects/NexabellePharma` | ecommerce, health | live MVP |
| Life Hub | `/Volumes/Data/Cursor Projects/Personal` | web-app | building |
| ScanEdit | `/Volumes/Data/Cursor Projects/ScanEdit` | web-app, SaaS | MVP |
| TV_customization | `/Volumes/Data/Cursor Projects/TV_customization` | automation | experiment |
| Hauz | `/Volumes/Data/Cursor Projects/Water Testing` | IoT, automation | early MVP |
| auto dialer | `/Volumes/Data/Cursor Projects/auto dialer` | automation | proposal only |
| Interview Savvy | `/Volumes/Data/Cursor Projects/interviewsavvytest` (+ forks) | AI, edtech, web-app | live client |
| ARVO Automations | `/Volumes/Data/ARVO/BitBucket/arvo-automations` | AI, automation | internal live |
| ARVO Agents | `/Volumes/Data/ARVO/BitBucket/arvo-agents` | AI-agents | MVP→prod |
| ARVO CMS | `/Volumes/Data/ARVO/BitBucket/arvo-cms` | CMS, edtech | active |
| ARVO Console | `/Volumes/Data/ARVO/BitBucket/arvo-console-fe` | edtech | MVP |
| ARVO Virtual Teacher | `/Volumes/Data/ARVO/BitBucket/chatbot` | chatbot, edtech | internal |
| Web Games Dashboard | `/Volumes/Data/ARVO/BitBucket/webgamesdashboard` | games, edtech | internal |
| Notification Hub | `/Volumes/Data/ARVO/BitBucket/arvo-notificationhub-fe` | edtech, automation | mature internal |

---

*End of inventory. Next research step: pick top 10 case-study outlines + clearance list (client/employer) + screenshot gaps.*
