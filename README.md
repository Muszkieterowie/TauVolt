# TauVolt

## Project Snapshot

TauVolt is a B2C MVP concept for a platform that gives retail users access to tokenized energy assets. The project uses Tauron as a reference case for market context and inspiration, not as an official partner or participant.

This workspace is intentionally minimal. Its purpose is to help shape a clear MVP before moving into deeper research, technical architecture, legal design, or implementation.

## Current Build Direction

- Frontend: `Next.js`
- Backend: `Convex`
- Data mocking: later phase, not the current priority
- Design direction: familiar, consumer-friendly, and easy to understand

See [ROADMAP.md](ROADMAP.md) for the implementation roadmap written for AI agents.

## Version control

The repository is meant to be cloned and completed with a **local install**, not with checked-in dependencies.

- **Tracked in Git:** application source (`app/`, `components/`, `lib/`), Convex backend (`convex/`, including `convex/_generated` for types and API wiring), `package.json`, `package-lock.json`, TypeScript and Next config, Docker files, and project documentation (for example `README.md`, `ROADMAP.md`, `BACKEND_README.md`).
- **Not tracked (see `.gitignore`):** `node_modules/`, Next.js build output (`.next/`, `out/`), local environment files (`.env`, `.env.local`, and similar), and TypeScript incremental cache files (`*.tsbuildinfo`). Install dependencies with `npm install` after cloning; run `npx convex dev` to configure Convex and refresh generated files as needed.
- **Template for env:** [`.env.example`](.env.example) documents the variable name the app expects; copy it to `.env.local` if you are not relying on the Convex CLI to create that file for you.

## Run the project locally

TauVolt is a **Next.js** frontend with a **Convex** backend. You need both processes running on your machine.

### Prerequisites

- **Node.js** 18.18 or newer (20 LTS is a safe default)
- **npm** (bundled with Node)
- A **Convex** account for the first-time CLI login (the `convex dev` step opens a browser to authenticate)

### Step-by-step

1. **Install dependencies** from the repository root:

   ```bash
   npm install
   ```

2. **Start Convex** in a dedicated terminal. This pushes your functions, runs the local Convex backend, and writes or updates `.env.local` with `NEXT_PUBLIC_CONVEX_URL` (required by the app):

   ```bash
   npx convex dev
   ```

   Equivalent npm script: `npm run convex:dev`. Leave this process running.

3. **Seed demo data** (optional but recommended for a populated UI). In another terminal, with Convex still running:

   ```bash
   npx convex run seed:seedDemoData
   ```

4. **Start the Next.js app** in a second terminal:

   ```bash
   npm run dev
   ```

5. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

- The app reads **`NEXT_PUBLIC_CONVEX_URL`** from `.env.local`. After a successful `npx convex dev`, that file should contain the URL of your local Convex deployment (typically `http://127.0.0.1:3210`).
- If you are wiring things manually, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONVEX_URL` to match the URL printed by the Convex CLI.

### Optional checks

- Typecheck: `npm run typecheck`
- Production build: `npm run build`

### Docker (alternative)

To run inside Docker with the same Convex + Next flow, use the compose file and follow the **Docker Workflow** section in [BACKEND_README.md](BACKEND_README.md).

## Backend Docs

Backend architecture, Dockerized development workflow, API exposure, and future self-hosting notes are documented in [BACKEND_README.md](BACKEND_README.md).

## Problem Statement

Retail users have limited access to energy infrastructure as an investment category. Existing opportunities are often complex, capital-intensive, institution-focused, or disconnected from everyday consumer understanding of energy and sustainability.

TauVolt aims to make energy-linked real-world assets more accessible through a consumer-friendly product that offers fractional exposure in a simple and understandable format.

## Target User

- Retail users interested in alternative investments
- Consumers motivated by energy transition and infrastructure themes
- People who want lower-friction access to asset-backed opportunities

## MVP Value Proposition

TauVolt offers B2C users a simple way to discover, evaluate, and gain fractional exposure to tokenized energy assets through one clear digital flow.

For the MVP, the value proposition is clarity and accessibility rather than maximum product breadth.

## What Users Buy or Access

In v1, users access tokenized exposure to selected energy-linked assets. The MVP should present these opportunities in a way that feels understandable to non-expert users, with clear asset descriptions, expected benefits, and basic risk information.

The first concept is not a full marketplace for every asset class. It is a focused consumer product around a narrow set of energy asset opportunities.

## Basic Business Model

- Platform fee on transactions or onboarding
- Potential asset servicing or management fee
- Future optional premium features such as analytics, portfolio views, or educational tools

## Core User Flow

1. User lands on TauVolt and understands the core concept quickly.
2. User explores one or more tokenized energy asset opportunities.
3. User reviews simplified asset information, expected value, and key risks.
4. User completes onboarding and investment-related checks.
5. User gains access to a tokenized position and a basic portfolio view.

## Definitely In Scope For MVP

- B2C positioning
- Tokenized energy assets as the core offer
- A simple product narrative that non-experts can understand
- A narrow, focused MVP instead of a broad platform
- Tauron used only as a reference case for market inspiration

## Out Of Scope For V1

- Official Tauron partnership assumptions
- A full legal or regulatory framework
- Multi-segment support beyond the first B2C use case
- A broad asset marketplace with many categories
- Deep technical architecture or smart contract implementation

## Open Questions And Risks

- What exact asset type should be first in the MVP
- How the tokenized product should be framed for legal and compliance viability
- Which geography and user jurisdiction should be targeted first
- Whether users care more about yield, sustainability, or energy-theme exposure
- How much complexity retail users will tolerate in onboarding

## Current Working Assumptions

- `TauVolt` is the working platform name
- The project language is English
- The first output is a brainstorming brief, not a pitch deck or codebase
- The immediate goal is to define a clear MVP concept before expanding scope
