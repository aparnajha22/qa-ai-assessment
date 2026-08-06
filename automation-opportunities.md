# My automation opportunities

Flows I explored manually or only partially automated — ranked for what I would tackle next after this assessment core.

## High value (what I would do next sprint)

| ID | Flow | Why I would automate | My approach |
|----|------|----------------------|-------------|
| A1 | Full API E2E in one spec | Mirrors my UI-AC2/API-AC2 as one lifecycle | One `@smoke` spec: register → login → cart → add → invoice |
| A2 | Invoice list GET after create | I only assert create today — want persistence proof | API GET invoices; UI My Invoices row count |
| A3 | Token expiry handling | Token TTL ~5 min — worried about slow UI suites | Refresh token helper or re-login mid-flow |
| A4 | Profile update | Common regression after auth changes | API PATCH user + UI profile edit |

## Medium value

| ID | Flow | My notes |
|----|------|----------|
| B1 | Product search API | Pair with my TC-UI-04 if search endpoint exists |
| B2 | Cart remove / decrement qty | Complements qty increase in TC-UI-05 |
| B3 | Invalid billing checkout (UI) | Manual TC-M-08 — automate validation messages |
| B4 | Parallel workers | UI suite ~3 min serial — split specs for CI |

## Lower priority (I deferred for this exercise)

| ID | Flow | Why I skipped |
|----|------|---------------|
| C1 | Rentals module | Out of assessment scope |
| C2 | Admin / reporting | Not in customer journey I tested |
| C3 | Non-COD payment gateways | Sandbox complexity |
| C4 | Visual regression | Not required for capability exercise |

## What I already automated (core)

- Register, login, profile (UI)
- Catalog browse, search, add-to-cart, qty (UI)
- COD checkout + double confirm + invoice (UI)
- Register, login, cart, products, add, verify cart, invoice, negatives (API)

## Traceability

My manual CSV → UI spec IDs (`TC-UI-01` … `TC-UI-07`) → API spec IDs (`TC-API-01` … `TC-API-08`). See `traceability-matrix.md`.
