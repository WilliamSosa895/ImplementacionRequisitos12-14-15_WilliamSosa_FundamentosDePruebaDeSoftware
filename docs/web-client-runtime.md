# Web Client Runtime by Environment

## Objective

Ensure the web client can run in multiple network environments without code changes.

## Runtime Configuration

The web client must use `VITE_API_BASE_URL` from external configuration.

- Example local: `VITE_API_BASE_URL=http://localhost:3000`
- Example LAN: `VITE_API_BASE_URL=http://192.168.100.9:3000`
- Example school network: `VITE_API_BASE_URL=http://172.20.10.2:3000`

## Network Change Procedure

1. Update `.env` with current network IP values:
   - `APP_BASE_URL`
   - `CORS_ORIGIN`
   - `VITE_API_BASE_URL`
2. Recreate containers:
   - `docker compose up -d --force-recreate backend frontend`
3. Optional automation:
   - `pwsh -NoProfile -ExecutionPolicy Bypass -File .\scripts\update-network-ip.ps1 -IpAddress <NEW_IP>`

## Contract Consistency

The web client consumes the same RF-12 endpoints as mobile and CLI:

- `POST /auth/password-reset/request`
- `POST /auth/password-reset/confirm`

Expected error JSON shape used by client handling:

```json
{
  "status": "error",
  "code": "RATE_LIMITED",
  "message": "No fue posible completar la solicitud."
}
```
