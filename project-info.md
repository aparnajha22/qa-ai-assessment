# Project Info

**Primary AI Tool(s) Used:** Cursor (Auto / Composer for planning & docs; coding model for Playwright page objects and debugging)  
**Application Under Test:** Practice Software Testing Toolshop – Checkout & Application Flow  
**UI:** https://practicesoftwaretesting.com/  
**API:** https://api.practicesoftwaretesting.com  
**Assessment Start Date:** 2026-08-06 / **Submission Date:** 2026-08-06

## Project Summary

Focused QA effort on Toolshop new-user registration through cash-on-delivery checkout and invoice verification, covered manually and with Playwright Prism automation for both UI and API. Scope stays small: smoke for critical happy paths, regression for negatives and edge cases around auth, cart, and billing validation.

## Tools Used

- Cursor AI (prompting, scaffolding, debugging)
- Playwright (Prism framework) – UI + API automation
- Chromium
- `@faker-js/faker` for unique user data
- Axios / Playwright `request` for API calls
- HTML Playwright report + execution-reports folder for evidence
- Playwright MCP (browser exploration when available)

## Setup Summary – AI-assisted QA workflow

### 1. How I provide project and SUT context to the tool

I paste the base URLs, the flows I care about (auth, cart, COD checkout, invoices), known quirks (double confirm on invoice; strict billing country/postal rules), and the Prism folder conventions (`UI/pageobjects`, `API/pageobjects`, `tests/`). I ask for one phase at a time so prompts stay short and reviewable.

### 2. How I use AI for requirement analysis

I ask for journey maps, risks, and testable ACs from the live app/API behavior, then validate by exploring the UI and probing endpoints myself before locking scope.

### 3. How I use AI for test planning and strategy (UI vs API, smoke vs regression)

I have AI propose a smoke vs regression split, then trim to 5–8 cases per tier (manual, UI auto, API auto). Smoke covers register/login, product visibility, cart create/add, invoice create. Regression covers negatives, search, quantity update, unauthorized access, and invoice list.

### 4. How I use AI for manual test case design

I generate CSV rows for functional / negative / edge cases, then edit IDs, steps, and expected results so they match real UI labels and API status codes.

### 5. How I use AI for automation design

I keep Prism patterns: page objects under `UI/pageobjects` and `API/pageobjects`, helpers in utilities, specs under `tests/UI Test` and `tests/API Test`, tags `@smoke` / `@regression`.

### 6. How I validate and refine AI-generated test cases and scripts

I run each new spec locally, fix selectors/payloads from failures, and only keep assertions that match live responses. AI output is a draft, not the final suite.

### 7. How I use AI for test data generation, environment assumptions, and API payloads

Faker-style unique emails and strong passwords (breached passwords are rejected). Invoice payload uses billing fields that pass country validation (e.g. country `TG` with postal `1234AA` as verified against the API). Env vars hold base URLs only — no real secrets.

### 8. How I use AI for debugging failing tests and interpreting logs

I paste the failing assertion / API body (no tokens), ask for likely cause, then confirm with a manual curl/UI check before applying the fix.

### 9. What information I avoid sharing unnecessarily with AI tools

Passwords beyond throwaway test users, bearer tokens, personal PII, internal credentials, and anything from real customer environments.

### 10. How I would reuse this QA workflow in a real project

Same phase loop: context → risks/ACs → manual CSV → smoke automation → regression → prompt history + execution evidence. Swap SUT URLs and page objects; keep tags, report location, and iterative commits.

## Coverage map

See also: `traceability-matrix.md`, `API-TestScenarios.md`, `tool-workflow.md`, `exploratory-testing-notes.md`, `automation-opportunities.md`, `defect-report.md`.

| Area | Manual | UI Auto | API Auto | Tags |
|------|--------|---------|----------|------|
| Register / Login / Profile | Yes | Yes | Yes | Smoke / Regression |
| Catalog browse / search | Yes | Yes | Yes | Smoke / Regression |
| Cart create / add / qty | Yes | Yes | Yes | Smoke / Regression |
| COD checkout / invoice | Yes | Yes | Yes | Smoke / Regression |
| Negatives (auth, billing, unauthorized) | Yes | Yes | Yes | Regression |

## Requirement & risk notes

- **Auth:** registration password policy + leaked-password check; login error messaging; short-lived API token.
- **Cart:** empty cart checkout blocked; quantity updates must reflect totals.
- **Checkout/Invoice:** COD payment requires **confirm twice** in UI; API invoice rejects mismatched country/city/postal.
- **Out of scope for core:** admin reports, rentals, payment gateways beyond COD.
