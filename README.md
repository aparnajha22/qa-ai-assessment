# Toolshop QA – Prism Playwright

Playwright Prism automation for Practice Software Testing (Toolshop): UI + API coverage for registration, catalog, cart, cash-on-delivery checkout, and invoices.

## Prerequisites

1. Node.js 18+ and npm
2. Clone this repo
3. Install dependencies and browser:

```bash
npm install
npx playwright install chromium
```

4. Copy env file:

```bash
copy .env.example .env
```

(or `cp .env.example .env` on macOS/Linux)

## What is in this repo

| Path | Purpose |
|------|---------|
| `FunctionalTestCase.csv` | Manual functional cases (Smoke / Regression) |
| `API-TestScenarios.md` | API scenario list (maps to `TC-API-*` specs) |
| `project-info.md` | Project context, AI workflow, risks, coverage map |
| `tool-workflow.md` | AI tool workflow (phases, context, validation loop) |
| `exploratory-testing-notes.md` | Exploratory session findings |
| `automation-opportunities.md` | Next automation candidates |
| `defect-report.md` | RCA for SUT quirks found during testing |
| `traceability-matrix.md` | AC → manual → UI → API mapping |
| `ai-prompts/` | Prompt history by phase |
| `UI/pageobjects/` | Toolshop UI page objects (Prism) |
| `API/pageobjects/toolshopApi.js` | Toolshop API helper |
| `UI/resources/data/toolshopData.js` | Dynamic user + invoice payloads |
| `tests/UI Test/` | UI specs |
| `tests/API Test/` | API specs |
| `execution-reports/playwright-report/` | HTML report after a run (submission evidence) |
| `execution-reports/results.json` | JSON results after a run |
| `execution-reports/screenshots/` | My UI evidence — catalog through checkout and invoices |
| `execution-reports/STATUS.md` | My run log — commands, pass count, where artifacts live |
| `.cursor/` | Cursor MCP / settings (Playwright MCP optional) |
| `.agents/skills/` | Cursor agent skills |

## How to run

| Command | What runs |
|---------|-----------|
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:regression` | Tests tagged `@regression` |
| `npm run test:api` | API specs only |
| `npm run test:ui` | UI specs only |
| `npm test` | Same as regression project |
| `npm run test:report` | Open last HTML report |

Examples:

```bash
npm run test:api
npm run test:ui
npm run test:smoke
npm run test:regression
```

## Tags and count

- Manual: 8 cases in `FunctionalTestCase.csv`
- UI automation: 7 cases (`@smoke` / `@regression`)
- API automation: 8 cases (`@smoke` / `@regression`)

## Test data notes

- Users are generated per run (unique email + strong password). Breached passwords are rejected by the API.
- Register UI requires **house number**.
- Catalog may show out-of-stock items; UI helpers pick an **in-stock** product before add-to-cart.
- COD checkout needs **Confirm twice** (first → Payment was successful, second → thanks / invoice number).
- Positive API invoice billing uses country `TG` + postal `1234AA` (validated against live API). Invalid country/city combos are used for negative tests.

## Reports

After any run:

- HTML: `execution-reports/playwright-report/index.html` → `npm run test:report`
- JSON: `execution-reports/results.json`
- Screenshots + run log: `execution-reports/screenshots/`, `execution-reports/STATUS.md`
- Failures keep screenshot / video / trace under `test-results/`

## Cursor tooling

- Playwright MCP configured in `.cursor/mcp.json` for browser exploration when the MCP server is connected.
- Caveman and related skills live under `.agents/skills/` for short, focused prompting.
