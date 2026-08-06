# AI Prompts – Automation and Debugging

Prompts used while building Playwright Prism UI/API automation and fixing failures.

---

### Entry 1 – Prism page object structure

**Prompt:**
```
Add Toolshop UI page objects for auth, catalog, checkout under UI/pageobjects
following Prism style (class + module.exports). Wire a ToolshopPOManager.
Keep locators on data-test attributes.
```

**AI Response Summary:**
Created toolshopAuthPage, toolshopCatalogPage, toolshopCheckoutPage and ToolshopPOManager with getters.

**Debugging Outcome:**
Useful scaffold. Had to extend later for house_number and in-stock product selection after live runs.

---

### Entry 2 – Register stuck on form

**Prompt:**
```
UI register stays on /auth/register. Screenshot shows validation error.
What field missing on Toolshop register?
```

**AI Response Summary:**
Suggested checking required fields and password rules.

**Debugging Outcome:**
Screenshot showed "House number is required" — new `data-test="house_number"` field. Also truncated faker last names to ≤12 chars after "must not be greater than 20 characters" error. Fixed in toolshopData + auth page.

---

### Entry 3 – Add to cart timeout

**Prompt:**
```
TC-UI-05 waits forever on [data-test="add-to-cart"]. Product page opens.
Likely out of stock?
```

**AI Response Summary:**
Check for out-of-stock banner; pick another product.

**Debugging Outcome:**
Confirmed first catalog product often OOS (`out-of-stock` visible, add disabled). Added `openInStockProduct()` loop. Fixed.

---

### Entry 4 – COD double confirm

**Prompt:**
```
Checkout reaches Payment with Cash on Delivery. After first Confirm see
"Payment was successful" and Confirm still there. How to assert invoice?
```

**AI Response Summary:**
Click Confirm again; wait for thanks/invoice number text; then open My Invoices.

**Debugging Outcome:**
Matched live UI. Sequential waits (success → second confirm → thanks) made TC-UI-06 stable. Also handle checkout Sign in step if session not present.

---

### Entry 5 – API invoice 422

**Prompt:**
```
POST /invoices returns 422 for US New York 10001 billing.
TG + Hesselbury + 1234AA works in sample. Keep which for positives?
```

**AI Response Summary:**
Use validated TG payload for happy path; keep US combo as negative 422 case.

**Debugging Outcome:**
Confirmed live. API suite 8/8 passed with that split.

---

### Entry 6 – Prompt iteration (register page object — bad vs refined)

I kept this entry to show how I refined prompts after a failed run, not just one-shot copy-paste.

**Prompt v1 (too vague — AI missed house_number):**
```
Create Toolshop register automation. Fill the form and submit.
Use data-test locators.
```

**AI Response Summary (v1):**
Generated register flow with name, email, password, address fields — no `house_number`.

**What failed:** TC-UI-01 stuck on `/auth/register`. Screenshot: "House number is required."

**Prompt v2 (refined — specific failure + constraint):**
```
UI register stays on /auth/register after submit.
Screenshot shows "House number is required".
Toolshop uses data-test="house_number". Update toolshopAuthPage.registerUser
and test data. Keep faker last names short (API rejects >20 chars).
```

**AI Response Summary (v2):**
Added `houseNumber` fill in auth page object; truncated faker names in `toolshopData.js`.

**Validation Notes:**
Re-ran TC-UI-01 — passed. I logged v1 as a reminder: vague prompts waste a debug cycle; paste error text + locator names in the follow-up prompt.

**Debugging Outcome:**
This pattern (vague → failure → specific prompt) is the iteration reviewers asked for. Same loop for OOS products and double Confirm.
