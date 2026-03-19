# Auth Register API

## Endpoint

`POST /api/auth/register`

## Request

```json
{
  "email": "user@example.com",
  "password": "Password#1234",
  "confirmPassword": "Password#1234"
}
```

## Responses

- `201` registro exitoso
- `400` validación inválida (`VALIDATION_ERROR`)
- `409` correo duplicado (`EMAIL_ALREADY_EXISTS`)

## Safe Error Format

```json
{
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Datos de entrada inválidos."
}
```
