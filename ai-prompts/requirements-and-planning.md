# AI Prompts – Requirements and Planning

Prompts used while exploring Practice Software Testing (Toolshop) and shaping the test plan.

---

### Entry 1 – Understand the SUT

**Prompt:**
```
I am testing https://practicesoftwaretesting.com/ (Toolshop ecommerce).
Summarize the main user journeys I should cover for a focused QA effort:
registration, login, browse/search, cart, checkout with cash-on-delivery, and invoices.
Call out high-risk areas and anything unusual about checkout/invoice generation.
Keep it practical for a small smoke + regression suite.
```

**AI Response (short summary):**
Mapped core journeys: register → login → profile; catalog browse/search → add to cart → quantity update → COD checkout → My Invoices. Flagged invoice/payment confirmation and address validation as higher risk. Suggested keeping smoke thin (happy paths) and regression for negatives/edge cases.

**Validation Notes:**
Cross-checked against live UI. Confirmed COD checkout needs confirm action pressed twice before invoice appears. Kept scope to auth + cart + checkout + invoice + product list/search.

---

### Entry 2 – Risk analysis

**Prompt:**
```
From a QA risk view for Toolshop UI + API (https://api.practicesoftwaretesting.com):
list top risks for auth, cart state, checkout, and invoice APIs.
Suggest what must be smoke vs regression. Max 8 UI and 8 API automated cases total.
```

**AI Response (short summary):**
Risks: weak password/leaked-password rejection on register; short-lived bearer token (~5 min); cart empty/invalid product; billing country/postal validation; unauthorized invoice create; UI double-confirm payment step. Smoke = register/login, create cart, add product, create invoice. Regression = negatives + search + quantity update + profile/invoice list.

**Validation Notes:**
Probed API: register rejects breached passwords; invoice billing example with country `TG` + postal `1234AA` succeeds; US/NL mismatches fail. Token `expires_in` = 300. Adjusted plan accordingly.

---

### Entry 3 – Acceptance criteria style objectives

**Prompt:**
```
Draft 2 UI ACs and 2 API ACs for Toolshop focused on new-user checkout and invoice.
Make them testable. Include register/login/profile and browse → cart → COD → invoice.
For API: register → login → token → cart → products → invoice.
```

**AI Response (short summary):**
UI AC1: register, login, verify profile. UI AC2: browse, multi-item cart with qty update, COD checkout, invoice under My Invoices. API AC1: register, login, bearer token, create cart. API AC2: list products, add to cart, verify cart, generate invoice with billing + COD.

**Validation Notes:**
Adopted these as primary objectives. Traceability ID prefix: UI-AC1/UI-AC2, API-AC1/API-AC2. Trimmed extra flows (admin, rentals) out of core scope.
