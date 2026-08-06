# Traceability Matrix

Requirements (AC) → manual cases → UI automation → API automation.

## UI acceptance criteria

| AC | Manual | UI Auto | Notes |
|----|--------|---------|-------|
| UI-AC1 Register, login, profile | TC-M-01, TC-M-02, TC-M-03 | TC-UI-01, TC-UI-03 | TC-UI-01 smoke e2e |
| UI-AC2 Browse → cart → COD → invoice | TC-M-04 … TC-M-08 | TC-UI-02, TC-UI-04, TC-UI-05, TC-UI-06, TC-UI-07 | Double confirm in TC-UI-06 |

## API acceptance criteria

| AC | API Scenario | API Auto |
|----|--------------|----------|
| API-AC1 Register, login, token, cart | TC-API-01 … TC-API-03, TC-API-07 | Same IDs in spec |
| API-AC2 Products, cart, invoice | TC-API-04 … TC-API-06, TC-API-08 | TG billing for positive; US combo negative |

## Coverage by type

| Type | Manual (CSV) | UI | API |
|------|--------------|-----|-----|
| Functional / positive | TC-M-01, 02, 04, 06, 07 | TC-UI-01, 02, 05, 06 | TC-API-01 … 06 |
| Negative | TC-M-03, 08 | TC-UI-03 | TC-API-07, 08 |
| Edge | TC-M-08 | TC-UI-07 (in-stock pick) | Dynamic product id |
| Smoke tag | M-01,02,04,06,07 | UI-01,02,05,06 | API-01 … 06 |
| Regression tag | All manual | All UI | All API |
