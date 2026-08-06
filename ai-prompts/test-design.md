# AI Prompts – Test Design

Prompts used to shape manual + automation scenarios for Toolshop UI and API.

---

### Entry 1 – Manual suite from ACs

**Prompt:**
```
Using these ACs for Toolshop:
UI-AC1 register/login/profile
UI-AC2 browse → multi-item cart + qty → COD checkout → My Invoices
API-AC1 register/login/token/create cart
API-AC2 products → add cart → verify → invoice COD
Create max 8 manual test cases covering functional, negative, edge.
Tag each Smoke and/or Regression. Output CSV-friendly rows.
```

**AI Response Summary:**
Produced 8 cases: valid register, login+profile, wrong password, browse product, search, multi-item cart+qty, COD+double confirm invoice, empty/invalid checkout.

**Validation Notes:**
Kept all 8. Rewrote steps to match real UI labels (Sign in, My Invoices). Emphasized confirm twice on payment. Dropped wishlist/admin ideas to stay in limit.

---

### Entry 2 – UI automation candidates

**Prompt:**
```
From the manual CSV, pick 6–8 UI Playwright cases.
Prefer stable happy paths for @smoke and put negatives/search/qty under @regression.
List case id, title, tag only.
```

**AI Response Summary:**
Suggested UI register+login smoke, home products smoke, add-to-cart smoke, full COD e2e smoke/regression, wrong password regression, search regression, qty update regression, invoice list regression.

**Validation Notes:**
Merged register+login+profile into one smoke e2e to save count. Final UI auto set target: 7 specs with clear tags.

---

### Entry 3 – API automation candidates

**Prompt:**
```
Design 6–8 Playwright API tests for Toolshop:
register, login token, create cart, list products, add to cart, get cart, create invoice COD,
plus negatives: bad login, unauthorized invoice or invalid billing.
Tag smoke vs regression.
```

**AI Response Summary:**
Smoke chain for happy path lifecycle; separate regression for 401 login, invalid billing country, missing auth on invoice.

**Validation Notes:**
Verified payloads against live API first. Will share cart_id/token via test fixtures/state, not hardcoded expired tokens.
