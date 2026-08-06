# My AI prompts – test data

Prompts I used for UI/API test data and invoice payloads.

---

### Entry 1 – Unique registration data

**My prompt:**
```
Generate a safe registration payload pattern for Toolshop API/UI.
Password must pass complexity and must not be a known breached password.
Need unique email each run. Include address fields and DOB rules (18–75).
```

**AI response (my summary):**
Faker email + timestamp, password like `Toolshop#Qa{timestamp}`, fixed adult DOB, US address for profile; phone digits only.

**How I validated:**
I confirmed `Welcome01!` is rejected as leaked. My timestamp password works. I kept the pattern in `UI/resources/data` and API helpers.

---

### Entry 2 – Invoice billing payload

**My prompt:**
```
Toolshop POST /invoices rejects some country/city/postal combos.
Assessment-style body used billing_country TG and postal 1234AA with city Hesselbury.
Confirm a working COD invoice payload and a failing one for my negative tests.
```

**AI response (my summary):**
Working: street Zoey Shore, city Hesselbury, state Florida, country TG, postal 1234AA, payment_method cash-on-delivery, payment_details {}. Failing: US + New York + 10001 often fails city/country validation.

**How I validated:**
I called the API live. TG payload succeeded; US/NL failed as expected. I locked TG for positive invoice tests.

---

### Entry 3 – Product selection strategy

**My prompt:**
```
For my cart tests, should I hardcode a product id or fetch first in-stock product from GET /products?
```

**AI response (my summary):**
Fetch first in-stock product each run — avoids brittle IDs after catalog refresh.

**How I validated:**
I adopted dynamic product id from GET /products for API and UI (first visible in-stock card / searched item).
