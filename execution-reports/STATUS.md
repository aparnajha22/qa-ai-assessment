# My execution evidence

I keep all submission proof in `execution-reports/` so reviewers do not hunt across the repo.

## Last run I recorded (2026-08-06)

I ran the full regression suite after stabilizing UI checkout and API billing payloads:

```bash
npm run test:regression
```

**Result:** 15 passed — 8 API + 7 UI (`@regression` project). Runtime ~3.6 min (UI serial).

I also ran API and UI projects separately earlier the same day; all green before I bundled evidence here.

## What I stored and why

| Artifact | Path | Why I included it |
|----------|------|-------------------|
| HTML Playwright report | `execution-reports/playwright-report/index.html` | Per-test pass/fail, duration — open locally or in browser |
| JSON results | `execution-reports/results.json` | Machine-readable summary for reviewers |
| UI screenshots | `execution-reports/screenshots/` | Catalog, product, login, checkout thanks, My Invoices |
| This note | `execution-reports/STATUS.md` | My run commands + what passed |

## How to view the HTML report

```bash
npm run test:report
```

Or open `execution-reports/playwright-report/index.html` in a browser.

## Commands I used while building the suite

```bash
npm run test:api
npm run test:ui
npm run test:smoke
npm run test:regression
```

After any run, Playwright refreshes the HTML report and `results.json` in this folder.

## Checkout evidence screenshots

I captured logged-in checkout proof with:

```bash
node scripts/capture-evidence-screenshots.js
```

Files `04-checkout-invoice-thanks.png` and `05-my-invoices.png` show COD double-confirm completion and invoice list.
