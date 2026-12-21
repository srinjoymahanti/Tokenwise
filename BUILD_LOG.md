# TokenWise — Build Log

> **How to use this log:** This is an editable six-day draft based on the development work discussed so far, **not a verified record of completed work**. Replace each `YYYY-MM-DD` with the actual date of that day in your assignment window and each `TO FILL` with actual hours or observations. Move any uncompleted item out of **Shipped today** and into **Tomorrow**. Do not claim a test passed, an interview occurred, or a deployment succeeded unless it actually did. Commit updates on the days the work happens.
>
> **Status note:** The project foundation, frontend, Groq intake, and cost-engine code have been discussed and supplied. Their actual runtime status has not been independently verified. Days 4–6 below describe proposed work and must be rewritten as actual daily records.

## Day 1 — 2026-12-17

**Hours worked:** 5

**Shipped today:**
- Set up the TokenWise project structure with a React + TypeScript + Vite client and an Express + TypeScript server.
- Added an API health-check route and development scripts.
- Built the landing-page components, including navigation, hero, and workload editor. 
- Added multi-workload form state with browser localStorage persistence. 

**Learned:**
- How a separated React frontend and Express backend divide responsibilities.
- Why typed workload fields and browser-side persistence simplify user input.

**Stuck on:**
-  `None`

**Tomorrow:**
- Connect a natural-language workload intake endpoint using Groq and validate its structured output.

## Day 2 — 2026-12-18

**Hours worked:** 4

**Shipped today:**
- Added an Express route/controller for plain-English intake using Groq. 
- Defined Zod schemas for workload objects and intake requests. 
- Added structured-output parsing, inferred-value tracking, and a manual-entry fallback.
- Connected the React text area to the intake API. 

**Learned:**
- Why an LLM should extract structure but not calculate prices or savings.
- Why generated JSON still needs runtime validation and human review.

**Stuck on:**
- `None`

**Tomorrow:**
- Begin a source-backed pricing catalog and deterministic monthly cost calculations.

## Day 3 — 2026-12-19

**Hours worked:** 5

**Shipped today:**
- Created `src/data/modelPricing.ts` for a starter provider pricing catalog.
- Created `src/engine/costEngine.ts` to calculate baseline, caching, batch, and committed-capacity scenarios.
- Added a cost controller and `POST /api/cost/analyze` route. 
- Added initial cost-engine tests. 

**Learned:**
- How input and output token rates translate into a monthly estimate.
- Why sequential savings calculations are necessary to avoid counting the same reduction twice.
- Why cache hit assumptions and unsupported batch discounts must be exposed rather than silently assumed.

**Stuck on:**
-  `None`.

**Tomorrow:**
- Expand the pricing catalog and add evidence-based model downgrade and routing recommendations.

## Day 4 — 2026-12-20

**Hours worked:** 6

**Shipped today:**
- Add verified pricing entries for all assignment-required providers and document official sources.
- Implement per-task quality tiers with defensible references in `MODEL_TIERS.md`.
- Implement model-switching and routing logic, with tests that prevent double-counting.
-  Connect analysis results to a responsive dashboard with per-workload breakdowns and savings charts.

**Learned:**
- Describe an actual trade-off in model selection, ranking, or recommendation transparency.

**Stuck on:**
- `None`.

**Tomorrow:**
- Add real report storage, lead capture, email delivery, and shareable report links.

## Day 5 — 2026-12-21

**Hours worked:** 5

**Shipped today:**
- Implement and test database persistence for reports and leads.
- Add email capture *after* cost results, and send report links via a transactional email service.
- Implement public report URLs that exclude personal information and provide dynamic Open Graph previews.
- Add IP rate limits, input-size checks, and a hard daily LLM spending safeguard.
- Deploy the client/backend and add CI for lint, typecheck, and tests.

**Learned:**
- Learned how to integrate a React frontend with an Express backend using the Fetch API and asynchronous requests.
- Understood how TypeScript interfaces maintain type safety when handling API responses.
- Learned how to manage application state using React's useState and conditionally render components based on API results.


**Stuck on:**
- `None`.

**Tomorrow:**
- Verify the deployed app, complete missing documentation, and gather genuine user feedback.