# API Examples - Password Reset

## Request reset
`POST /auth/password-reset/request`

```json
{
  "email": "usuario@example.com"
}
```

## Confirm reset
`POST /auth/password-reset/confirm`

```json
{
  "token": "<token>",
  "newPassword": "Password#1234",
  "confirmPassword": "Password#1234"
}
```

## Generic success response (request)
```json
{
  "status": "accepted",
  "message": "Si el correo corresponde a una cuenta activa, recibirás instrucciones."
}
```

## Confirm success response
```json
{
  "status": "success",
  "message": "Tu contraseña fue actualizada correctamente."
}
```
