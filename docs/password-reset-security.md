# Seguridad del módulo de restablecimiento de contraseña

## Controles implementados
- Generación de token con `crypto.randomBytes(32)`.
- Almacenamiento de token como hash `SHA-256`.
- Hash de contraseñas con `bcrypt`.
- Validaciones fuertes con `express-validator`.
- Rate limiting máximo de 5 solicitudes por hora por cuenta o IP.
- Token de un solo uso y expiración a 15 minutos.
- Invalidación de sesiones activas tras cambio de contraseña.

## Auditoría
Se registra en `audit_log`:
- fecha y hora
- dirección IP
- user agent
- resultado (éxito o fracaso)

## Recomendaciones operativas
- Rotar credenciales SMTP periódicamente.
- Restringir acceso de escritura a tablas de auditoría.
- Monitorear eventos `RATE_LIMITED` y `INVALID_TOKEN`.
