# Development Changelog

## 2026-04-17 - Project foundation and product planning

- Created the TauVolt project workspace and initial project brief
- Added the first roadmap document for the MVP direction
- Locked the core stack:
  - `Next.js`
  - `Convex`
- Established the B2C tokenized energy asset framing

Files and areas:

- `README.md`
- `ROADMAP.md`

Verification:

- project workspace created successfully

Remaining issues:

- no application code yet at this stage

## 2026-04-17 - Convex backend foundation

- Added the first Convex schema and backend domain modules
- Implemented backend areas for:
  - assets
  - analytics
  - auth
  - insights
  - investments
  - portfolio
  - settings
  - users
- Added seeded local demo data and local demo-user fallback behavior

Files and areas:

- `convex/schema.ts`
- `convex/*.ts`
- `convex/lib/auth.ts`
- `convex/seed.ts`

Verification:

- local Convex deployment configured
- generated Convex API files created

Remaining issues:

- app routes still needed to be wired at this stage

## 2026-04-17 - App routes and UI integration

- Implemented shared app shell and route surfaces:
  - `/`
  - `/assets`
  - `/assets/[slug]`
  - `/portfolio`
  - `/analytics`
  - `/settings`
- Added server-side Convex client helpers in `lib/convex.ts`
- Connected route loaders to Convex queries and mutations
- Added dynamic rendering for backend-backed pages

Files and areas:

- `app/`
- `components/`
- `lib/convex.ts`
- `app/styles.css`

Verification:

- `npm run typecheck`
- `npm run build`

Remaining issues:

- onboarding route missing
- waitlist flow still placeholder
- report detail route missing

## 2026-04-17 - Backend docs and Docker planning

- Added backend-specific operational documentation
- Added agent handoff file
- Added Dockerized development workflow files
- Added thin HTTP-style Convex API exposure plan and implementation

Files and areas:

- `BACKEND_README.md`
- `AGENT_STATUS.md`
- `Dockerfile`
- `docker-compose.yml`
- `.dockerignore`
- `convex/http.ts`

Verification:

- `npm run typecheck`
- `npm run build`

Remaining issues:

- Docker validation depends on a machine with Docker available
- self-hosted Convex remains a documented future path, not active architecture
