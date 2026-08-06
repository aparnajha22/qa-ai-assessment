# AI Prompts – Test Data

Prompts used for UI/API test data and invoice payloads.

---

### Entry 1 – Unique registration data

**Prompt:**
```
Generate a safe registration payload pattern for Toolshop API/UI.
Password must pass complexity and must not be a known breached password.
Need unique email each run. Include address fields and DOB rules (18–75).
```

**AI Response Summary:**
Suggested faker email + timestamp, password like `Toolshop#Qa{timestamp}`, DOB fixed adult date, US address for profile; phone digits only.

**Validation Notes:**
Confirmed `Welcome01!` rejected as leaked. Timestamp password works. Kept pattern in `UI/resources/data` and API helpers.

---

### Entry 2 – Invoice billing payload

**Prompt:**
```
Toolshop POST /invoices rejects some country/city/postal combos.
Assessment-style body used billing_country TG and postal 1234AA with city Hesselbury.
Confirm a working COD invoice payload and a failing one for negative tests.
```

**AI Response Summary:**
Working: street Zoey Shore, city Hesselbury, state Florida, country TG, postal 1234AA, payment_method cash-on-delivery, payment_details {}. Failing: US + New York + 10001 often fails city/country validation on this API.

**Validation Notes:**
Live call succeeded with TG payload; US/NL attempts failed as expected. Locked TG payload for positive invoice tests.

---

### Entry 3 – Product selection strategy

**Prompt:**
```
For cart tests, should I hardcode a product id or fetch first in-stock product from GET /products?
```

**AI Response Summary:**
Fetch first in-stock product each run; avoids brittle IDs after catalog refresh.

**Validation Notes:**
Adopted dynamic product id from GET /products for API and UI (select first visible card / searched item).
