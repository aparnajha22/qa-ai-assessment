# My AI prompts – test design

Prompts I used to shape my manual suite and automation scenarios for Toolshop UI and API.

---

### Entry 1 – Manual suite from ACs

**My prompt:**
```
Using these ACs for Toolshop:
UI-AC1 register/login/profile
UI-AC2 browse → multi-item cart + qty → COD checkout → My Invoices
API-AC1 register/login/token/create cart
API-AC2 products → add cart → verify → invoice COD
Create max 8 manual test cases covering functional, negative, edge.
Tag each Smoke and/or Regression. Output CSV-friendly rows.
```

**AI response (my summary):**
8 cases: valid register, login+profile, wrong password, browse product, search, multi-item cart+qty, COD+double confirm invoice, empty/invalid checkout.

**How I validated:**
I kept all 8. I rewrote steps to match real UI labels (Sign in, My Invoices). I emphasized confirm twice on payment. I dropped wishlist/admin ideas to stay within the limit.

---

### Entry 2 – UI automation candidates

**My prompt:**
```
From my manual CSV, pick 6–8 UI Playwright cases.
Prefer stable happy paths for @smoke and put negatives/search/qty under @regression.
List case id, title, tag only.
```

**AI response (my summary):**
Suggested register+login smoke, home products smoke, add-to-cart smoke, full COD e2e, wrong password regression, search regression, qty update regression, invoice list regression.

**How I validated:**
I merged register+login+profile into one smoke e2e to save count. My final UI set: 7 specs with clear tags.

---

### Entry 3 – API automation candidates

**My prompt:**
```
Design 6–8 Playwright API tests for Toolshop:
register, login token, create cart, list products, add to cart, get cart, create invoice COD,
plus negatives: bad login, unauthorized invoice or invalid billing.
Tag smoke vs regression.
```

**AI response (my summary):**
Smoke chain for happy-path lifecycle; separate regression for 401 login, invalid billing country, missing auth on invoice.

**How I validated:**
I verified payloads against the live API first. I share cart_id/token via test state — I never hardcode expired tokens.
