# API Test Scenarios

Practice Software Testing API — scenarios aligned with automation IDs and ACs API-AC1 / API-AC2.

Base: `https://api.practicesoftwaretesting.com`

## Smoke / regression scenarios

| ID | Scenario | Type | Expected | Tags | AC |
|----|----------|------|----------|------|-----|
| TC-API-01 | Register new user with valid payload | Functional | 201, user id + email in body | Smoke, Regression | API-AC1 |
| TC-API-02 | Login with registered credentials | Functional | 200, `access_token`, `token_type: bearer` | Smoke, Regression | API-AC1 |
| TC-API-03 | Create cart with valid bearer token | Functional | 201, cart `id` | Smoke, Regression | API-AC1 |
| TC-API-04 | List products and add item to cart | Functional | 200 products; 200 add with result message | Smoke, Regression | API-AC2 |
| TC-API-05 | Get cart and verify line items | Functional | 200; items match product + quantity | Smoke, Regression | API-AC2 |
| TC-API-06 | Generate COD invoice for cart | Functional | 201 invoice; COD payment method | Smoke, Regression | API-AC2 |
| TC-API-07 | Login with wrong password | Negative | 401 | Regression | API-AC1 |
| TC-API-08 | Invoice with invalid billing country combo | Negative | 422 validation error | Regression | API-AC2 |

## Sample invoice payload (positive)

```json
{
  "billing_street": "Zoey Shore",
  "billing_city": "Hesselbury",
  "billing_state": "Florida",
  "billing_country": "TG",
  "billing_postal_code": "1234AA",
  "payment_method": "cash-on-delivery",
  "cart_id": "<from create cart>",
  "payment_details": {}
}
```

## Preconditions

- Unique email per run (faker + timestamp)
- Password passes complexity and is not on leaked-password list
- Bearer token from login; token expires in ~300 seconds

## Automation location

`tests/API Test/01_toolshopApi.spec.js` — helper: `API/pageobjects/toolshopApi.js`
