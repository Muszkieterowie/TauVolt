# TauVolt Roadmap

## Purpose

This roadmap is written for AI agents and future collaborators. Its goal is to make the next implementation steps explicit, ordered, and easy to execute without re-deciding the project direction each time.

TauVolt is a B2C MVP for tokenized energy asset exposure. Tauron is a reference case for market inspiration only and must not be presented as a partner, operator, or official participant.

## Locked Decisions

- Product name: `TauVolt`
- Audience: B2C users
- Core offer: tokenized energy assets
- Frontend stack: `Next.js`
- Backend stack: `Convex`
- Design direction: familiar, intuitive, and consumer-friendly
- Mocked data: needed later, but not the immediate task
- Current priority: define the roadmap and implementation sequence clearly

## Product Goal

Build an MVP that helps retail users discover, understand, and access tokenized energy asset opportunities through a simple digital product. The first version should feel trustworthy, easy to navigate, and narrow in scope.

## MVP Scope

The MVP should include:

- A landing experience that explains the product clearly
- A simple asset discovery experience
- An asset detail view with plain-language information
- A lightweight onboarding flow concept
- A basic portfolio or holdings view concept
- A backend structure that can later support real and mocked data

The MVP should not include:

- Real token issuance logic
- Full legal or compliance implementation
- Deep analytics
- Multi-role enterprise tooling
- Broad marketplace functionality across many asset classes

## Technical Direction

### Frontend

Use `Next.js` as the application framework. The frontend should prioritize:

- fast iteration
- clean routing
- reusable UI sections
- strong support for a marketing site plus app-style pages

### Backend

Use `Convex` as the backend foundation. The backend should eventually support:

- asset records
- user-related portfolio data
- onboarding-related progress states
- content needed for simple dashboard views

Do not over-design the backend in the first pass. Create only the minimal structure needed to support the MVP.

### Data Strategy

Mock data is a planned later step. For now:

- define what data entities will be needed
- do not spend the first implementation cycle generating large mock datasets
- keep the schema and UI easy to connect to mocked records later

### Design Direction

The interface should feel familiar rather than experimental. That means:

- recognizable consumer fintech patterns
- high clarity over novelty
- simple navigation
- strong readability
- trust-oriented presentation of asset information

Avoid a visually confusing or overly futuristic crypto aesthetic.

## Delivery Phases

## Phase 1: Product and UX Definition

Goal: translate the concept into a buildable MVP shape.

Deliverables:

- define the core pages and user journey
- define the essential UI sections for each page
- define the minimum backend entities needed
- define what the onboarding flow includes in v1
- define what the portfolio view must show in v1

Output expected from this phase:

- page map
- MVP feature list
- draft data model list
- list of v1 assumptions and deferred items

## Phase 2: Application Foundation

Goal: create the initial app structure with the chosen stack.

Deliverables:

- scaffold the `Next.js` app
- connect the project to `Convex`
- establish a clean folder structure
- add base layout and navigation
- create placeholder routes for the main pages

Output expected from this phase:

- running app shell
- backend connected at a basic level
- starter page architecture

## Phase 3: Core User Experience

Goal: implement the visible MVP flows without worrying about real production complexity yet.

Deliverables:

- landing page
- asset listing page
- asset detail page
- onboarding flow screens
- portfolio view shell

Output expected from this phase:

- users can move through the main conceptual journey
- the app communicates the TauVolt proposition clearly

## Phase 4: Data Modeling and Mock Data

Goal: introduce realistic development data once the product structure is stable.

Deliverables:

- define the first `Convex` entities and relationships
- add mock asset records
- add mock portfolio and onboarding states
- bind UI components to structured data

Output expected from this phase:

- screens render from structured application data instead of only static copy

## Phase 5: MVP Hardening

Goal: make the MVP coherent, consistent, and ready for demos or internal review.

Deliverables:

- tighten content and trust messaging
- improve visual consistency
- handle empty and loading states
- verify responsive behavior
- remove obvious dead ends and unfinished paths

Output expected from this phase:

- demo-ready MVP with a familiar and polished feel

## Initial Page Set

The first version should be planned around these pages:

- Home
- Explore Assets
- Asset Detail
- Onboarding
- Portfolio

Optional later additions:

- FAQ
- Learn
- Profile or Settings

## Initial Data Entities

Agents should plan around these initial entities:

- `Asset`
- `AssetPerformanceSummary`
- `User`
- `PortfolioHolding`
- `OnboardingStatus`

These are directional and should stay lightweight in the first pass.

## Agent Instructions

When implementing this project, AI agents should follow these rules:

- preserve the B2C MVP focus
- do not expand the scope into a full trading platform
- keep Tauron as a reference case only
- optimize for clarity and trust, not crypto-native complexity
- keep architecture simple until product needs justify expansion
- postpone large-scale data mocking until the application structure exists
- prefer reusable components and a clean information architecture

## Definition Of Done For The Next Work Stage

The next execution stage is complete when:

- the app structure is initialized with `Next.js`
- `Convex` is selected and integrated as the backend foundation
- the core page map is reflected in the codebase
- the product direction remains consistent with this roadmap
- the project is ready for a later mock-data pass

## Immediate Next Task

The next implementation task after this roadmap should be to define the page map and MVP feature breakdown before writing significant application code.
