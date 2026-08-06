# Automation Opportunities Identified

Flows explored manually or partially covered — ranked for next automation wave after core smoke/regression.

## High value (next sprint)

| ID | Flow | Why automate | Suggested approach |
|----|------|--------------|-------------------|
| A1 | Full API E2E chain in one spec | Mirrors UI-AC2/API-AC2 as single lifecycle test | One `@smoke` spec: register → login → cart → add → invoice |
| A2 | Invoice list GET after create | Confirms persistence beyond create response | API: GET invoices; UI: My Invoices table row count |
| A3 | Token expiry handling | Token TTL ~5 min — long UI suites may fail | Refresh token helper or re-login mid-flow |
| A4 | Profile update | Common regression after auth changes | API PATCH user + UI profile edit |

## Medium value

| ID | Flow | Notes |
|----|------|-------|
| B1 | Product search API | If search endpoint exists — pair with TC-UI-04 |
| B2 | Cart remove / decrement quantity | Complements qty increase (TC-UI-05) |
| B3 | Checkout with invalid billing (UI) | Manual TC-M-08 — automate validation messages |
| B4 | Parallel workers | UI suite ~3 min serial — split specs for CI speed |

## Lower priority / out of core

| ID | Flow | Reason deferred |
|----|------|-----------------|
| C1 | Rentals module | Out of assessment scope |
| C2 | Admin / reporting | Not in Toolshop customer journey |
| C3 | Payment gateways other than COD | Sandbox complexity |
| C4 | Visual regression | Not required for capability exercise |

## Already automated (core)

- Register, login, profile (UI)
- Catalog browse, search, add-to-cart, qty (UI)
- COD checkout + double confirm + invoice (UI)
- Register, login, cart, products, add, verify cart, invoice, negatives (API)

## Traceability

Manual CSV → UI spec IDs (`TC-UI-01` … `TC-UI-07`) → API spec IDs (`TC-API-01` … `TC-API-08`). See `traceability-matrix.md`.
