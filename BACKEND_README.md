# TauVolt Backend

## Overview

TauVolt currently uses **Convex** as its backend. This is not a custom Express, Nest, or Fastify API server. The backend today consists of:

- Convex functions in [`convex/`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/convex)
- a local Convex deployment for development
- server-side data access through [`lib/convex.ts`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/lib/convex.ts)
- seeded local demo data through `seedDemoData`

The app communicates with the backend using `ConvexHttpClient` and the generated function references in `convex/_generated/api`.

## Backend Modules

Current backend modules:

- `assets`
  - marketplace queries, asset lookup, asset overview, technical specs, roadmap
- `analytics`
  - asset performance series, impact summary, portfolio analytics
- `auth`
  - current-user resolution
- `insights`
  - report listing and report detail lookup
- `investments`
  - reservation creation, listing, and cancellation
- `portfolio`
  - overview, allocation, performance, holdings, transactions, next distribution
- `settings`
  - account configuration, profile updates, preference updates, financial nodes
- `users`
  - viewer profile lookup

## Data Model Overview

The source of truth for the backend schema is [`convex/schema.ts`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/convex/schema.ts).

Main tables include:

- `users`
- `userProfiles`
- `assets`
- `assetMetrics`
- `assetPerformanceSnapshots`
- `assetRoadmapMilestones`
- `assetTechnicalSpecs`
- `investmentReservations`
- `portfolioHoldings`
- `portfolioSnapshots`
- `portfolioTransactions`
- `distributions`
- `insightReports`
- `analyticsSummaries`
- `notificationPreferences`
- `linkedFinancialNodes`
- `securitySettings`
- `waitlistEntries`

These tables are already sufficient for the current MVP demo and should be extended carefully rather than redesigned.

## How The App Talks To The Backend

The app uses server-side helpers in [`lib/convex.ts`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/lib/convex.ts).

That file is responsible for:

- creating the `ConvexHttpClient`
- reading `NEXT_PUBLIC_CONVEX_URL`
- calling generated Convex functions from the app
- exposing page-oriented loaders and mutations for the route files

Current route/backend mapping:

- `/` uses asset-card and marketplace summary data
- `/assets` uses marketplace queries and search/filter behavior
- `/assets/[slug]` uses asset overview, performance, and reservation data
- `/portfolio` uses portfolio summaries, holdings, and transactions
- `/analytics` uses portfolio analytics plus reports
- `/settings` uses account configuration, preferences, and financial-node mutations

## Current Internal API Surface

This is the main backend interface for the app and for future agent work.

### `assets.*`

- `listMarketplace`
  - returns filtered/paginated asset listings
  - used by `/assets`
  - read-only
  - safe to extend carefully
- `getAssetBySlug`
  - returns a single asset by slug
  - read-only
- `getAssetCards`
  - returns asset cards for featured/general display
  - used by `/` and related-card displays
  - read-only
- `searchAssets`
  - returns marketplace search results
  - used by `/assets`
  - read-only
- `getAssetOverview`
  - returns the main detail-page bundle
  - used by `/assets/[slug]`
  - read-only
- `getAssetTechnicalSpecs`
  - returns asset technical rows
  - used by `/assets/[slug]`
  - read-only
- `getAssetRoadmap`
  - returns milestone data
  - used by `/assets/[slug]`
  - read-only

### `analytics.*`

- `getAssetPerformanceSeries`
  - returns chart data for an asset
  - used by `/assets/[slug]`
  - read-only
- `getAssetImpactSummary`
  - returns impact-related metrics
  - read-only
- `getPortfolioAnalytics`
  - returns portfolio-level analytics blocks
  - used by `/analytics`
  - read-only

### `auth.currentUser`

- returns the current resolved user
- supports demo-mode fallback for the local anonymous deployment
- read-only

### `insights.*`

- `listReports`
  - returns reports for analytics/report views
  - used by `/analytics`
  - read-only
- `getReport`
  - returns one report by slug or id
  - ready for report-detail pages
  - read-only

### `investments.*`

- `createReservation`
  - creates reservation intent
  - mutating
  - used by `/assets/[slug]`
- `listUserReservations`
  - returns current user reservations
  - read-only
- `cancelReservation`
  - cancels a reservation
  - mutating

### `portfolio.*`

- `getOverview`
- `getAllocation`
- `getPerformanceSeries`
- `listHoldings`
- `listRecentTransactions`
- `getUpcomingDistribution`

All are read-only and are used by `/portfolio`.

### `settings.*`

- `getAccountConfiguration`
  - used by `/settings`
  - read-only
- `updateProfile`
  - mutating
- `updateNotificationPreferences`
  - mutating
- `listFinancialNodes`
  - read-only
- `createFinancialNodePlaceholder`
  - mutating
- `deleteFinancialNode`
  - mutating
- `setPrimaryFinancialNode`
  - mutating

### `users.*`

- `getViewerProfile`
  - returns current user + profile bundle
  - read-only
  - useful for onboarding or user-status extensions later

## Local Development Workflow

### Standard local workflow

1. Start the local Convex backend:

```bash
npx convex dev
```

2. Seed local data when needed:

```bash
npx convex run seed:seedDemoData
```

3. Run the app:

```bash
npm run dev
```

4. Verify before handing off:

```bash
npm run typecheck
npm run build
```

### Local environment notes

- `.env.local` is generated by Convex local setup
- `NEXT_PUBLIC_CONVEX_URL` points the app to the local Convex deployment
- local anonymous deployments use the demo-user fallback in [`convex/lib/auth.ts`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/convex/lib/auth.ts)
- future production auth should not remove that fallback until a replacement local developer flow exists

## Docker Workflow

This Docker setup is for **development consistency**, not production deployment.

Files:

- [`Dockerfile`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/Dockerfile)
- [`docker-compose.yml`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/docker-compose.yml)
- [`.dockerignore`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/.dockerignore)

### What the container is for

The container wraps the existing local development workflow:

- run the app in a controlled Node environment
- allow running `npx convex dev` in the same container
- preserve local Convex state via the mounted workspace

### Exposed ports

- `3000` for the Next.js app
- `3210` for the local Convex API
- `3211` for local Convex site/actions
- `6790` for the local Convex dashboard

### Recommended Docker dev pattern

Start the container:

```bash
docker compose up
```

This starts the app development service.

In a second terminal, start Convex inside the same container:

```bash
docker compose exec app npx convex dev
```

Seed the backend when needed:

```bash
docker compose exec app npx convex run seed:seedDemoData
```

### Alternate pattern

If you want a one-off shell in the dev container:

```bash
docker compose run --service-ports app bash
```

Then run:

```bash
npx convex dev
npm run dev
```

in separate shell sessions inside the container.

### What runs inside Docker vs what the app connects to

The app still connects to the **Convex local deployment**, using:

- `NEXT_PUBLIC_CONVEX_URL=http://127.0.0.1:3210`

Inside the containerized workflow, Convex still remains the backend. Docker only standardizes the local runtime environment.

## HTTP API Exposure

The primary internal API remains the Convex function surface described above.

For external development and tool-friendly access, a thin HTTP layer is added in:

- [`convex/http.ts`](/Users/main/Desktop/ETHkato/RWA%20Tauron%20Project/convex/http.ts)

Current read-oriented HTTP endpoints:

- `GET /api/assets`
  - returns marketplace asset data
  - supports query params:
    - `q`
    - `type`
    - `country`
    - `featured`
- `GET /api/assets/{slug}`
  - returns one asset detail bundle
- `GET /api/reports/{slug}`
  - returns one report detail payload

These endpoints are:

- intentionally thin
- based on existing Convex queries
- meant for external access and tooling
- not the new primary backend contract

Avoid adding broad REST duplication of every Convex function unless there is a concrete external consumer.

## Future: Self-Hosted Convex In Docker

This is a future option, not the current default.

### Current state

- local Convex development
- local generated types
- local SQLite-backed development state under `.convex/local/default`
- app connected through `NEXT_PUBLIC_CONVEX_URL`

### Future state

Possible future architecture:

- self-host the open-source Convex backend in Docker
- move from “local dev subprocess” to “operated backend service”
- define explicit persistence, secrets, networking, and environment management

### What would need to change first

- deployment model
  - choose local-only, staging, or production self-hosting ownership
- environment variables
  - document backend URL, client URL, admin access, and secrets
- persistence
  - define durable volumes and backup expectations
- networking
  - define hostnames, ports, reverse proxy behavior, and app/backend reachability
- secrets and config
  - stop relying on local anonymous defaults
- API URL wiring
  - update `NEXT_PUBLIC_CONVEX_URL` and related settings for self-hosted environments
- operational ownership
  - decide who runs, monitors, upgrades, and recovers the backend

Do not treat this as active architecture yet. The project today is still optimized for local Convex development.
