# CLI Client Runtime (RF-14)

## Commands

- Request reset:
  - `node clients/cli/src/index.js reset request --email user@example.com`
- Confirm reset:
  - `node clients/cli/src/index.js reset confirm --token <token> --new-password Password#12345 --confirm-password Password#12345`

## Exit Codes

- `0`: success
- `2`: validation error
- `3`: API error
- `4`: usage error
- `10`: unexpected error

## Externalized Configuration

The CLI reads runtime configuration from:

1. Environment variables:
   - `API_BASE_URL`
   - `API_TIMEOUT_MS`
2. Optional JSON file path from `CLI_CONFIG_PATH`

### Example `cli.config.json`

```json
{
  "API_BASE_URL": "http://192.168.100.9:3000",
  "API_TIMEOUT_MS": 10000
}
```

## Multiplatform Usage

### Windows (PowerShell)

```powershell
$env:API_BASE_URL="http://192.168.100.9:3000"
node clients/cli/src/index.js reset request --email user@example.com
```

### Linux/macOS (bash/zsh)

```bash
API_BASE_URL=http://192.168.100.9:3000 node clients/cli/src/index.js reset request --email user@example.com
```

## Output Contract

Success (stdout) and errors (stderr) are JSON payloads compatible with RF-14 contract consumption.
