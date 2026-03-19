# RF-14 Portability Validation Report

## Scope

Final evidence for Phase 6 (ISO 25010 portability) of feature `002-rf14-client-portability`.

## Environment Snapshot

- Host OS: Windows
- Docker Desktop Engine: running
- Backend health: `GET /health -> {"status":"ok"}`
- Services started with: `docker compose up -d postgres mailhog backend frontend`

## Adaptability Validation (T030)

Evidence that web, mobile, and CLI use the same backend endpoints:

- Web adapter call to `POST /auth/password-reset/request`:
  - Result: `{"status":"accepted","message":"Si el correo corresponde a una cuenta activa, recibirás instrucciones."}`
- Mobile adapter call to `POST /auth/password-reset/request`:
  - Result: `{"status":"accepted","message":"Si el correo corresponde a una cuenta activa, recibirás instrucciones."}`
- CLI command `reset request` to same endpoint:
  - Result: `{"status":"accepted","message":"Si el correo corresponde a una cuenta activa, recibirás instrucciones."}`

Conclusion: same backend and contract consumed by all three clients.

## Installability Validation - CLI (T031)

Validated on two OS/runtime targets.

- Windows (PowerShell + Node 20+):
  - Success command exit: `0`
  - API error command exit (`INVALID_TOKEN`): `3`
- Linux (Node 20-alpine container):
  - Success command exit: `0`
  - API error command exit (`INVALID_TOKEN`): `3`

Conclusion: CLI is installable and operable in both Windows and Linux environments with deterministic exit codes.

## Installability Validation - Mobile (T032)

Validated with two mobile environment profiles against the same backend:

- Android profile style (`EXPO_PUBLIC_API_BASE_URL`):
  - Result: accepted response from `POST /auth/password-reset/request`
- iOS/emulator profile style (`API_BASE_URL` fallback):
  - Result: accepted response from `POST /auth/password-reset/request`

Conclusion: mobile adapter resolves external config across both profile styles without code changes.

## Replaceability Validation (T033)

Cross-client `confirm` operation with invalid token (64 chars) produced consistent API-level behavior:

- Web: error `code=INVALID_TOKEN`
- Mobile: error `code=INVALID_TOKEN`
- CLI: JSON error `code=INVALID_TOKEN`, non-zero deterministic exit code

Conclusion: client can be replaced (web/mobile/CLI) while backend logic remains unchanged.

## RB1-RB6 Traceability (T034)

- RB1 (standard REST API): validated through shared use of `/auth/password-reset/request` and `/auth/password-reset/confirm`.
- RB2 (same endpoints across platforms): validated by web/mobile/CLI live calls to identical routes.
- RB3 (standard JSON responses): validated by accepted and error payloads with `status`, `message`, and `code` when applicable.
- RB4 (at least two OS): validated for CLI in Windows and Linux container runtime.
- RB5 (externalized client config): validated via `VITE_API_BASE_URL`, `API_BASE_URL`, `EXPO_PUBLIC_API_BASE_URL`, `API_TIMEOUT_MS`.
- RB6 (backend deployable across environments): backend started and validated in Docker without logic changes; local-compatible URL contract preserved.

## Quickstart by Platform (T035)

- Web:
  - Set `VITE_API_BASE_URL=http://localhost:3000`
  - Run web app/tests with existing frontend scripts
- Mobile adapter:
  - Set `API_BASE_URL` or `EXPO_PUBLIC_API_BASE_URL`
  - Invoke services from mobile app integration layer
- CLI:
  - Request reset:
    - `node clients/cli/src/index.js reset request --email user@example.com`
  - Confirm reset:
    - `node clients/cli/src/index.js reset confirm --token <token> --new-password Password#12345 --confirm-password Password#12345`

## Final Status

Phase 6 tasks T030-T035 completed with traceable evidence.
