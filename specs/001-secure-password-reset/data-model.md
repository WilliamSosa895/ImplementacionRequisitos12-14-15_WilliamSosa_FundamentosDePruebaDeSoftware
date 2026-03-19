# Data Model: RF-12 Restablecimiento seguro de contraseña

## Entidad: users
- Purpose: Representa cuentas registradas (estudiante/personal).
- Fields:
  - `id` (UUID, PK)
  - `email` (varchar, unique, not null, normalizado)
  - `password_hash` (varchar, not null, bcrypt)
  - `is_active` (boolean, not null, default true)
  - `updated_at` (timestamp)
- Validation Rules:
  - `email` con formato válido y normalizado.
  - `password_hash` siempre presente después de creación.
- Relationships:
  - 1:N con `password_reset_tokens`
  - 1:N con `sessions`
  - 1:N con `audit_log`

## Entidad: password_reset_tokens
- Purpose: Controla tokens temporales de restablecimiento.
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, FK -> users.id, not null)
  - `token_hash` (char(64), unique, not null, SHA-256 hex)
  - `expires_at` (timestamp, not null)
  - `used_at` (timestamp, nullable)
  - `revoked_at` (timestamp, nullable)
  - `created_at` (timestamp, not null)
  - `request_ip` (varchar, nullable)
  - `request_user_agent` (text, nullable)
- Validation Rules:
  - `expires_at` MUST ser `created_at + 15 minutos`.
  - `used_at` nullable; cuando existe, token no reutilizable.
  - `token_hash` único por token emitido.
- State Transitions:
  - `vigente`: `used_at IS NULL AND revoked_at IS NULL AND expires_at > now()`
  - `usado`: `used_at IS NOT NULL`
  - `expirado`: `expires_at <= now()`
  - `revocado`: `revoked_at IS NOT NULL`
- Concurrency Rule:
  - Consumo atómico por actualización condicional en transacción para garantizar single-use.

## Entidad: sessions
- Purpose: Sesiones activas de usuario autenticado.
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, FK -> users.id, not null)
  - `session_token_hash` (char(64), unique, not null)
  - `is_active` (boolean, default true)
  - `created_at` (timestamp)
  - `revoked_at` (timestamp, nullable)
- Validation Rules:
  - Una sesión revocada no puede reactivarse.
- State Transitions:
  - `activa` -> `revocada` tras cambio de contraseña.

## Entidad: audit_log
- Purpose: Registro trazable de eventos de seguridad del flujo.
- Fields:
  - `id` (UUID, PK)
  - `event_type` (varchar, not null)
  - `user_id` (UUID, FK -> users.id, nullable)
  - `account_reference` (varchar, nullable; email normalizado o hash)
  - `ip_address` (varchar, nullable)
  - `user_agent` (text, nullable)
  - `outcome` (varchar, not null: success|failure)
  - `reason_code` (varchar, nullable)
  - `created_at` (timestamp, not null)
- Validation Rules:
  - `created_at`, `outcome` y `event_type` obligatorios.
  - No almacenar token en claro ni contraseña en logs.

## Reglas de integridad transaccional
- En confirmación de restablecimiento, dentro de una sola transacción:
  1. Consumir token si está vigente y no usado.
  2. Actualizar `users.password_hash`.
  3. Invalidar `sessions` activas del usuario.
  4. Revocar tokens activos remanentes del usuario.
  5. Insertar evento en `audit_log`.
- Si falla cualquier paso, rollback completo.
