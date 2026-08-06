# AI Prompts – Documentation and Summary

Prompts used for README, project-info polish, and execution notes.

---

### Entry 1 – README runbook

**Prompt:**
```
Write a README for this Prism Playwright Toolshop project.
Include npm scripts for smoke, regression, api, ui.
Point to FunctionalTestCase.csv, ai-prompts/, project-info.md,
and where HTML/JSON reports land.
No fluff. Clear setup steps.
```

**AI Response Summary:**
Drafted install, .env.example copy, script table, folder map, tag strategy.

**Edits You Made:**
Tightened commands to match package.json. Added note that first catalog product may be out of stock (automation skips to in-stock). Removed any grading/assessment wording.

**Reason for Edits:**
Clarity for another engineer cloning the repo; keep tone as normal project docs.

---

### Entry 2 – Execution evidence note

**Prompt:**
```
Where should I store Playwright HTML/JSON report evidence so reviewers find it quickly?
```

**AI Response Summary:**
Keep default playwright-report/ for HTML; add execution-reports/results.json via reporter config; mention both in README.

**Edits You Made:**
Configured list + html + json reporters in playwright.config.js. Documented paths.

**Reason for Edits:**
Predictable evidence location without manual copy each run.

---

### Entry 3 – Bundle HTML report under execution-reports

**Prompt:**
```
I want reviewers to find all submission evidence in one folder.
Should I keep playwright-report at repo root or move HTML output under execution-reports?
```

**AI Response Summary:**
Point `playwright.config.js` html reporter to `execution-reports/playwright-report`; keep JSON in same parent; document in README and STATUS.

**Edits You Made:**
Changed html `outputFolder` to `execution-reports/playwright-report`. Updated `.gitignore` to `/playwright-report/` only at root. Committed `index.html` with green regression run. Added checkout/invoice screenshots beside JSON.

**Reason for Edits:**
One folder for portal reviewers — HTML, JSON, screenshots, my run log — without hunting the repo.
