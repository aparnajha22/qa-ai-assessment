# My AI tool workflow

How I used Cursor across this Toolshop assessment — my phase order, model choice, context pattern, and validation loop.

## Tools

| Tool | Role |
|------|------|
| Cursor (Auto / Composer) | Requirements, test design, docs, CSV, prompt history |
| Cursor (coding model) | Page objects, specs, debugging automation |
| Playwright MCP (optional) | Live browser exploration when connected |
| Caveman skill | Short prompts, one task per chat, lower token use |

## Phase workflow

```
1. Context load     → paste SUT URLs, ACs, Prism folder rules
2. Requirements     → journeys, risks, smoke vs regression split
3. Manual design    → FunctionalTestCase.csv (8 rows)
4. Prompt capture   → ai-prompts/* as each phase finishes
5. Automation       → UI/API page objects then tagged specs
6. Execute + fix    → run suite, paste failures back to AI, re-run
7. Evidence         → HTML/JSON reports, screenshots, STATUS.md
8. Git              → small commits per phase (not one bulk push)
```

## Context I always provide

- Base URLs (UI + API docs)
- Flow scope: auth → catalog → cart → COD checkout → invoices
- Known quirks: **confirm twice** on payment; **house_number** on register; in-stock product selection; invoice billing country/postal rules
- Repo conventions: `UI/pageobjects`, `API/pageobjects`, `tests/UI Test`, `tests/API Test`, `@smoke` / `@regression` tags
- Limits: max 5–8 cases per tier (manual, UI auto, API auto)

## Prompt pattern (iterative)

Each phase uses the same loop:

1. **Draft prompt** — one objective, constraints, output format
2. **AI output** — treat as draft
3. **Validate** — manual UI click or live API call
4. **Refine prompt** — paste error/selector/status code, ask for fix only
5. **Record** — copy final prompt + summary into `ai-prompts/`

Example iteration (register automation):

| Round | Prompt focus | Outcome |
|-------|--------------|---------|
| v1 | Scaffold auth page object | Missing `house_number` field |
| v2 | "Screenshot shows House number required" | Added field + faker length fix |
| v3 | Run green | Kept in automation-and-debugging.md |

## Validation rules (before accepting AI output)

- Every test case step must match real UI labels or API status codes
- No hardcoded tokens or product IDs that expire
- Assertions must come from a local run, not assumed docs
- Negative tests must use payloads proven to fail on live API
- Prompt history must show what changed after validation

## What I do not send to AI

- Production credentials, real customer PII, long-lived bearer tokens
- Internal company secrets unrelated to the public Toolshop sandbox

## Reuse on a real project

Same folder skeleton: `project-info.md`, `tool-workflow.md`, `ai-prompts/`, Prism page objects, tagged specs, execution-reports. Swap SUT URLs and ACs; keep the validate-before-commit loop and iterative git history.

## Related artifacts

| File | Purpose |
|------|---------|
| `project-info.md` | SUT summary, risks, coverage map |
| `ai-prompts/` | Full prompt history by phase |
| `exploratory-testing-notes.md` | Ad-hoc exploration findings |
| `automation-opportunities.md` | What to automate next |
| `defect-report.md` | SUT quirks / blockers found during testing |
