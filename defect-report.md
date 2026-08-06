# My defect notes / root cause analysis

While completing this assessment I hit blockers that looked like bugs but were mostly SUT quirks or gaps in my first automation draft. I documented each with RCA and what I changed — not formal Toolshop defect tickets.

---

## DR-01 — Registration fails without house number

| Field | Detail |
|-------|--------|
| **Found during** | TC-UI-01 automation first run |
| **Symptom** | Stuck on `/auth/register`; validation error on form |
| **Root cause** | UI added required `house_number` field; initial AI page object omitted it |
| **Resolution** | Added `data-test="house_number"` fill in `toolshopAuthPage.js`; updated test data |
| **Severity** | High (blocks all new-user flows) |
| **Type** | Test automation gap / undocumented UI change |

---

## DR-02 — Add-to-cart timeout on first catalog product

| Field | Detail |
|-------|--------|
| **Found during** | TC-UI-05 |
| **Symptom** | Timeout waiting for `[data-test="add-to-cart"]` |
| **Root cause** | First home product often out of stock — button disabled or absent |
| **Resolution** | `openInStockProduct()` loops cards until in-stock item found |
| **Severity** | High |
| **Type** | Data/state dependency |

---

## DR-03 — Invoice not shown after single Confirm click (COD)

| Field | Detail |
|-------|--------|
| **Found during** | TC-UI-06 / manual TC-M-07 |
| **Symptom** | "Payment was successful" but no invoice / thanks screen |
| **Root cause** | COD flow requires **second** Confirm click (assessment hint confirmed) |
| **Resolution** | `proceedSignedInAndPayCOD` clicks Confirm twice; assert thanks/invoice text |
| **Severity** | High |
| **Type** | UX / workflow quirk |

---

## DR-04 — API invoice 422 with US billing combo

| Field | Detail |
|-------|--------|
| **Found during** | API invoice positive test drafting |
| **Symptom** | `POST /invoices` → 422 for US / New York / `10001` |
| **Root cause** | API billing validation rejects some country/city/postal combinations |
| **Resolution** | Positive tests use TG + Hesselbury + `1234AA`; US combo kept as TC-API-08 negative |
| **Severity** | Medium |
| **Type** | API validation rule |

---

## DR-05 — Leaked password rejected on register

| Field | Detail |
|-------|--------|
| **Found during** | API TC-API-01 / test data design |
| **Symptom** | 422 on register with simple password e.g. `Welcome01!` |
| **Root cause** | API checks against breached-password database |
| **Resolution** | `buildUniqueUser()` uses timestamped strong password pattern |
| **Severity** | Medium |
| **Type** | Security policy (expected behavior) |

---

## Summary

| ID | Category | Automation impact |
|----|----------|-------------------|
| DR-01 | Missing field | Auth page object + data |
| DR-02 | Stock state | Catalog helper |
| DR-03 | Double confirm | Checkout flow |
| DR-04 | Billing validation | API payload strategy |
| DR-05 | Password policy | Faker password pattern |

No open blockers for core suite — **15/15 regression tests passed** (see `execution-reports/STATUS.md`).
