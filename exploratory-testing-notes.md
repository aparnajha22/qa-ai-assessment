# My exploratory testing notes

I explored Practice Software Testing Toolshop manually before locking automation scope. I used Cursor to hypothesize risks, then confirmed each finding in the UI or with live API calls — I did not trust AI summaries without checking.

## Session 1 — First walkthrough (UI)

**Charter:** Register → browse → cart → checkout → invoices

| Area | Observation | Impact on tests |
|------|-------------|-----------------|
| Register | New **house number** field required (`data-test="house_number"`) | TC-UI-01 blocked until field added |
| Register | Password `Welcome01!` rejected — leaked password list | Dynamic strong password in test data |
| Register | Last name length cap (~20 chars combined rules) | Truncate faker names in `toolshopData.js` |
| Catalog | First product on home often **out of stock** — add-to-cart disabled | `openInStockProduct()` helper |
| Checkout COD | After first **Confirm**: "Payment was successful" but Confirm still visible | Must click Confirm **twice** (TC-UI-06, TC-M-07) |
| Checkout | Billing country/postal must match API validation rules | Align UI billing with TG + `1234AA` pattern |
| My Invoices | Invoice appears only after full payment confirmation sequence | Assert after second confirm + navigate |

**Ideas not in core scope:** rentals, admin reports, wishlist, non-COD payment gateways.

## Session 2 — API doc probe

**Charter:** Auth → cart → products → invoice lifecycle

| Endpoint / behavior | Finding |
|---------------------|---------|
| POST `/users/register` | 201 on valid payload; 422 on breached password |
| POST `/users/login` | Returns bearer token; `expires_in` ≈ 300 seconds |
| POST `/carts` | Requires valid token; returns `cart_id` |
| GET `/products` | List usable for dynamic `product_id` |
| POST `/carts/{id}/product` | Add/update quantity |
| POST `/invoices` | COD body with country `TG`, postal `1234AA` succeeds |
| POST `/invoices` | US + NY + `10001` often returns **422** validation | Used as TC-API-08 negative |
| POST `/invoices` | Missing/invalid token → 401 | Covered in unauthorized scenarios |

## Session 3 — UI vs API parity check

| Flow step | UI | API | Notes |
|-----------|----|-----|-------|
| Register | Form validation visible | 201/422 JSON | UI shows field-level errors |
| Login error | Inline message | 401 body | Both covered |
| Empty cart checkout | Blocked in UI | N/A in core API suite | Manual TC-M-08 |
| Invoice create | Double confirm UX | Single POST with billing | Different interaction model |

## Exploratory risks still open (out of core)

- Token expiry mid-long UI flow (5 min) — could flake very slow suites
- Catalog data changes (product IDs, stock) — mitigated by dynamic product pick
- Rate limiting on public sandbox — not observed in runs but possible at scale

## How I used AI during exploration

- I asked Cursor to summarize journeys from the URL only — then I walked the UI myself.
- I used AI’s risk list as a checklist — I probed endpoints with real requests before adding cases.
- When automation failed, I pasted screenshots or response bodies into Cursor for targeted fixes (logged in `ai-prompts/automation-and-debugging.md`).
