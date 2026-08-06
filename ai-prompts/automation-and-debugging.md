# My AI prompts – automation and debugging

Prompts I used while building Playwright Prism UI/API automation and fixing failures.

---

### Entry 1 – Prism page object structure

**My prompt:**
```
Add Toolshop UI page objects for auth, catalog, checkout under UI/pageobjects
following Prism style (class + module.exports). Wire a ToolshopPOManager.
Keep locators on data-test attributes.
```

**AI response (my summary):**
Created toolshopAuthPage, toolshopCatalogPage, toolshopCheckoutPage and ToolshopPOManager with getters.

**What I learned:**
Good scaffold. I had to extend it later for house_number and in-stock product selection after live runs.

---

### Entry 2 – Register stuck on form

**My prompt:**
```
UI register stays on /auth/register. Screenshot shows validation error.
What field missing on Toolshop register?
```

**AI response (my summary):**
Suggested checking required fields and password rules.

**What I learned:**
Screenshot showed "House number is required" — new `data-test="house_number"` field. I also truncated faker last names to ≤12 chars after "must not be greater than 20 characters". I fixed `toolshopData` + auth page.

---

### Entry 3 – Add to cart timeout

**My prompt:**
```
TC-UI-05 waits forever on [data-test="add-to-cart"]. Product page opens.
Likely out of stock?
```

**AI response (my summary):**
Check for out-of-stock banner; pick another product.

**What I learned:**
First catalog product often OOS (`out-of-stock` visible, add disabled). I added `openInStockProduct()` loop. Fixed.

---

### Entry 4 – COD double confirm

**My prompt:**
```
Checkout reaches Payment with Cash on Delivery. After first Confirm see
"Payment was successful" and Confirm still there. How do I assert invoice?
```

**AI response (my summary):**
Click Confirm again; wait for thanks/invoice number text; then open My Invoices.

**What I learned:**
Matched live UI. Sequential waits (success → second confirm → thanks) made TC-UI-06 stable. I also handle checkout Sign in step when session not present.

---

### Entry 5 – API invoice 422

**My prompt:**
```
POST /invoices returns 422 for US New York 10001 billing.
TG + Hesselbury + 1234AA works in sample. Which should I keep for positives?
```

**AI response (my summary):**
Use validated TG payload for happy path; keep US combo as negative 422 case.

**What I learned:**
I confirmed live. My API suite went 8/8 with that split.

---

### Entry 6 – Prompt iteration (register page object — bad vs refined)

I kept this entry to show how I refined prompts after a failed run — not one-shot copy-paste.

**My prompt v1 (too vague — AI missed house_number):**
```
Create Toolshop register automation. Fill the form and submit.
Use data-test locators.
```

**AI response (v1):**
Register flow with name, email, password, address — no `house_number`.

**What failed:** TC-UI-01 stuck on `/auth/register`. Screenshot: "House number is required."

**My prompt v2 (refined — specific failure + constraint):**
```
UI register stays on /auth/register after submit.
Screenshot shows "House number is required".
Toolshop uses data-test="house_number". Update toolshopAuthPage.registerUser
and test data. Keep faker last names short (API rejects >20 chars).
```

**AI response (v2):**
Added `houseNumber` fill in auth page object; truncated faker names in `toolshopData.js`.

**How I validated:**
I re-ran TC-UI-01 — passed. I logged v1 as a reminder: vague prompts waste a debug cycle; I paste error text + locator names in the follow-up.

**What I learned:**
Same loop I used for OOS products and double Confirm — vague prompt → failure → specific prompt → validate.
