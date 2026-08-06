# My AI prompts – documentation and summary

Prompts I used for README, project-info polish, and execution evidence.

---

### Entry 1 – README runbook

**My prompt:**
```
Write a README for my Prism Playwright Toolshop project.
Include npm scripts for smoke, regression, api, ui.
Point to FunctionalTestCase.csv, ai-prompts/, project-info.md,
and where HTML/JSON reports land.
No fluff. Clear setup steps.
```

**AI response (my summary):**
Drafted install, .env.example copy, script table, folder map, tag strategy.

**Edits I made:**
I tightened commands to match package.json. I added a note that the first catalog product may be out of stock (my automation skips to in-stock). I removed assessment/grading wording — I want it to read like a normal project repo.

**Why I edited:**
Another engineer should clone and run without asking me. Normal project tone, not exam submission tone.

---

### Entry 2 – Execution evidence note

**My prompt:**
```
Where should I store Playwright HTML/JSON report evidence so reviewers find it quickly?
```

**AI response (my summary):**
Keep default playwright-report/ for HTML; add execution-reports/results.json via reporter config; mention both in README.

**Edits I made:**
I configured list + html + json reporters in playwright.config.js. I documented paths in README.

**Why I edited:**
I wanted predictable evidence location without manual copy each run.

---

### Entry 3 – Bundle HTML report under execution-reports

**My prompt:**
```
I want reviewers to find all my submission evidence in one folder.
Should I keep playwright-report at repo root or move HTML output under execution-reports?
```

**AI response (my summary):**
Point `playwright.config.js` html reporter to `execution-reports/playwright-report`; keep JSON in same parent; document in README and STATUS.

**Edits I made:**
I changed html `outputFolder` to `execution-reports/playwright-report`. I updated `.gitignore` to `/playwright-report/` only at root. I committed `index.html` from my green regression run. I added checkout/invoice screenshots beside JSON.

**Why I edited:**
One folder for portal reviewers — HTML, JSON, screenshots, my run log — without hunting the repo.
