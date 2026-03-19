# Portability Platform Matrix (RF-14)

## Clients

| Client | Scope | Runtime | Config Source |
|---|---|---|---|
| Web | RF-12 request/confirm flows | Browser | `VITE_API_BASE_URL` |
| Mobile | RF-12 request/confirm flows | React Native/Expo target | `API_BASE_URL` or `EXPO_PUBLIC_API_BASE_URL` |
| CLI | RF-12 request/confirm flows + admin ops | Node.js 20+ shell | `API_BASE_URL` |

## Supported Environments

| Layer | Local | Container | Cloud-ready |
|---|---|---|---|
| Backend API | Yes | Yes (Docker Compose) | Planned |
| Web client | Yes | Yes (Docker Compose) | Planned |
| Mobile client | Planned | N/A | Planned |
| CLI client | Planned | Optional | Planned |

## Externalized Configuration Contract

- API base URL key: `API_BASE_URL`
- Optional timeout key: `API_TIMEOUT_MS`
- Web-specific key: `VITE_API_BASE_URL`
- Mobile Expo fallback keys:
  - `EXPO_PUBLIC_API_BASE_URL`
  - `EXPO_PUBLIC_API_TIMEOUT_MS`

## Validation Checklist

- Same REST endpoints for web/mobile/CLI.
- Same JSON response contract for all clients.
- No client hardcodes backend host/port for runtime.
- Backend logic unchanged regardless of client.
