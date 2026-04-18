# Agent Status

## Current App Status

- Core app routes implemented:
  - `/`
  - `/assets`
  - `/assets/[slug]`
  - `/portfolio`
  - `/analytics`
  - `/settings`
- Backend is Convex with local demo data and generated API types
- `npm run typecheck` passes
- `npm run build` passes

## Completed Roadmap Phases

- Phase 1 `Product and UX Definition`: complete
- Phase 2 `Application Foundation`: complete
- Phase 3 `Core User Experience`: largely complete for current route set
- Phase 4 `Data Modeling and Mock Data`: substantially complete for local demo use

## Active Focus

- Phase 5 `MVP Hardening`
- backend docs and Dockerized dev workflow
- onboarding flow
- real waitlist flow
- report detail route
- clearer reservation visibility

## Partially Complete Areas

- Waitlist exists in schema/seed, but not yet as a real user flow
- Reports exist in backend and analytics listing, but not yet as dedicated detail pages
- Onboarding state exists in data model, but there is no `/onboarding` route yet
- Reservation flow exists, but the reservation state is not yet surfaced broadly in the UI

## Local Development Workflow

1. Start Convex:
   - `npx convex dev`
2. Seed local data if needed:
   - `npx convex run seed:seedDemoData`
3. Start app:
   - `npm run dev`
4. Verify before handoff:
   - `npm run typecheck`
   - `npm run build`

## Convex Notes

- App routes are intentionally dynamic where they depend on live backend data
- Local anonymous Convex deployments use the demo-user fallback in `convex/lib/auth.ts`
- Generated backend types live in `convex/_generated`
- Backend operational details are documented in [BACKEND_README.md](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/BACKEND_README.md)

## Active Risks

- Docker workflow still needs live validation on a machine with Docker fully available
- HTTP action layer should remain thin and not drift into full REST duplication
- Future production auth should not remove local demo usability without a replacement workflow

## Immediate Next Tasks

- add `/onboarding`
- implement real waitlist submission flow
- add `/reports/[slug]`
- expose reservation state more clearly in the UI
- continue responsive and copy polish
