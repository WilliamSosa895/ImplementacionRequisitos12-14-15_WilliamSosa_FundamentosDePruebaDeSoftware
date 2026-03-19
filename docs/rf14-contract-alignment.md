# RF-14 Contract Alignment

## Canonical Password Reset Endpoints

RF-14 requires all clients (web, mobile, CLI) to consume the same backend API contract.
The canonical operations are:

- `POST /auth/password-reset/request`
- `POST /auth/password-reset/confirm`

Contract source of truth:

- `specs/001-secure-password-reset/contracts/password-reset.openapi.yaml`

## JSON Response Standard

All clients must parse and present a normalized JSON payload.

- Success request: `status`, `message`
- Success confirm: `status`, `message`
- Error payload: `status`, `code`, `message`

## Shared Fixtures

Client-agnostic fixtures for response format validation are stored in:

- `clients/shared/fixtures/password-reset-response-fixtures.json`

These fixtures are reused to validate response shape consistency across web/mobile/CLI clients.
