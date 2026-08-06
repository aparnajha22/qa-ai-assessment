# My AI prompts – requirements and planning

Prompts I used while exploring Practice Software Testing (Toolshop) and shaping my test plan.

---

### Entry 1 – Understand the SUT

**My prompt:**
```
I am testing https://practicesoftwaretesting.com/ (Toolshop ecommerce).
Summarize the main user journeys I should cover for a focused QA effort:
registration, login, browse/search, cart, checkout with cash-on-delivery, and invoices.
Call out high-risk areas and anything unusual about checkout/invoice generation.
Keep it practical for a small smoke + regression suite.
```

**AI response (my summary):**
Core journeys: register → login → profile; catalog browse/search → add to cart → quantity update → COD checkout → My Invoices. AI flagged invoice/payment confirmation and address validation as higher risk. Suggested thin smoke (happy paths) and regression for negatives/edge cases.

**How I validated:**
I walked the live UI myself. I confirmed COD checkout needs Confirm pressed twice before invoice shows. I locked scope to auth + cart + checkout + invoice + product list/search.

---

### Entry 2 – Risk analysis

**My prompt:**
```
From a QA risk view for Toolshop UI + API (https://api.practicesoftwaretesting.com):
list top risks for auth, cart state, checkout, and invoice APIs.
Suggest what must be smoke vs regression. Max 8 UI and 8 API automated cases total.
```

**AI response (my summary):**
Risks: weak/leaked password on register; short-lived bearer token (~5 min); empty cart / invalid product; billing country/postal validation; unauthorized invoice; UI double-confirm on payment. Smoke = register/login, cart, add product, invoice. Regression = negatives, search, qty update, profile/invoice list.

**How I validated:**
I probed the API directly. Register rejects breached passwords. Invoice with country `TG` + postal `1234AA` works; US/NL combos fail. Token `expires_in` = 300. I adjusted my plan from that.

---

### Entry 3 – Acceptance criteria style objectives

**My prompt:**
```
Draft 2 UI ACs and 2 API ACs for Toolshop focused on new-user checkout and invoice.
Make them testable. Include register/login/profile and browse → cart → COD → invoice.
For API: register → login → token → cart → products → invoice.
```

**AI response (my summary):**
UI AC1: register, login, verify profile. UI AC2: browse, multi-item cart + qty, COD checkout, invoice under My Invoices. API AC1: register, login, bearer token, create cart. API AC2: products, add to cart, verify cart, invoice with billing + COD.

**How I validated:**
I adopted these as my primary objectives. Traceability prefixes: UI-AC1/UI-AC2, API-AC1/API-AC2. I cut admin and rentals — out of my core scope.
