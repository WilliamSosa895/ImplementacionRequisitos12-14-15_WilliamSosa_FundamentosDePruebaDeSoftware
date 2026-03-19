# Mobile Client Runtime (RF-14)

## Objective

Run password reset flows from mobile using the same RF-12 backend endpoints.

## Endpoint Contract

- `POST /auth/password-reset/request`
- `POST /auth/password-reset/confirm`

## Externalized Configuration

The mobile client reads API configuration from external sources:

- `API_BASE_URL`
- `API_TIMEOUT_MS`
- Expo fallback:
  - `EXPO_PUBLIC_API_BASE_URL`
  - `EXPO_PUBLIC_API_TIMEOUT_MS`

## Expected Error JSON

```json
{
  "status": "error",
  "code": "RATE_LIMITED",
  "message": "No fue posible completar la solicitud."
}
```

## Validation Scope

- Request and confirm services hit the same backend endpoints as web.
- Validation and error handling are consistent with RF-12.
- No mobile runtime host/port hardcoded in service logic.
