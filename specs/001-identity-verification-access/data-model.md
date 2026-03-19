# Data Model: RF-15 Verificacion de identidad y gestion segura de acceso

## Entidad: identity_verification_challenges
- Purpose: Representa el desafio temporal emitido para autorizar una accion sensible de cuenta.
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, FK -> users.id, not null)
  - `account_identifier` (varchar, not null; email/telefono/identificador)
  - `action_type` (varchar, not null; PASSWORD_CHANGE|PASSWORD_RESET_CONFIRM|EMAIL_UPDATE|SESSIONS_REVOKE|ACCOUNT_UNLOCK)
  - `channel` (varchar, not null; EMAIL inicialmente)
  - `code_hash` (char(64), not null, SHA-256 del codigo)
  - `expires_at` (timestamp, not null)
  - `max_attempts` (integer, not null, default 5)
  - `failed_attempts` (integer, not null, default 0)
  - `used_at` (timestamp, nullable)
  - `blocked_at` (timestamp, nullable)
  - `created_at` (timestamp, not null)
  - `request_ip` (varchar, nullable)
  - `request_user_agent` (text, nullable)
- Validation Rules:
  - `expires_at` MUST ser posterior a `created_at` y cumplir ventana exacta de 15 minutos desde emision.
  - `failed_attempts` MUST no ser negativo y no exceder `max_attempts` sin marcar bloqueo.
  - `code_hash` MUST almacenarse en hash; nunca en claro.
- State Transitions:
  - `pending`: `used_at IS NULL AND blocked_at IS NULL AND expires_at > now()`
  - `used`: `used_at IS NOT NULL`
  - `expired`: `expires_at <= now()`
  - `blocked`: `blocked_at IS NOT NULL`
- Concurrency Rule:
  - Consumo del desafio MUST ser atomico para evitar doble autorizacion en solicitudes concurrentes.

## Entidad: sensitive_action_requests
- Purpose: Representa la solicitud de accion sensible y su resultado final condicionado por verificacion.
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, FK -> users.id, not null)
  - `challenge_id` (UUID, FK -> identity_verification_challenges.id, nullable hasta vinculacion)
  - `action_type` (varchar, not null)
  - `status` (varchar, not null; pending|authorized|rejected|failed)
  - `reason_code` (varchar, nullable)
  - `created_at` (timestamp, not null)
  - `resolved_at` (timestamp, nullable)
- Validation Rules:
  - `status` MUST iniciar en `pending`.
  - `authorized` MUST requerir desafio valido y consumido.
- State Transitions:
  - `pending -> authorized` (verificacion exitosa)
  - `pending -> rejected` (codigo invalido/expirado/reutilizado/intentos excedidos)
  - `pending -> failed` (fallo temporal de procesamiento)

## Entidad: verification_audit_events
- Purpose: Registro estructurado y trazable de eventos de verificacion y resultado de accion sensible.
- Fields:
  - `id` (UUID, PK)
  - `user_id` (UUID, FK -> users.id, nullable)
  - `challenge_id` (UUID, FK -> identity_verification_challenges.id, nullable)
  - `action_request_id` (UUID, FK -> sensitive_action_requests.id, nullable)
  - `event_type` (varchar, not null; challenge_requested|challenge_validated|challenge_rejected|action_authorized|action_rejected)
  - `action_type` (varchar, not null)
  - `outcome` (varchar, not null; success|failure)
  - `reason_code` (varchar, nullable)
  - `ip_address` (varchar, not null)
  - `user_agent` (text, not null)
  - `created_at` (timestamp, not null)
- Validation Rules:
  - `event_type`, `action_type`, `outcome`, `created_at`, `ip_address`, `user_agent` obligatorios.
  - Sin datos sensibles en claro (codigo, secretos, contrasenas).

## Entidad: verification_rate_limit_windows
- Purpose: Controlar limitacion de velocidad para solicitud de desafios por cuenta e IP en ventanas de 1 hora.
- Fields:
  - `id` (UUID, PK)
  - `scope_type` (varchar, not null; ACCOUNT|IP)
  - `scope_key` (varchar, not null; identificador de cuenta o direccion IP)
  - `window_start` (timestamp, not null)
  - `window_end` (timestamp, not null)
  - `request_count` (integer, not null, default 0)
  - `updated_at` (timestamp, not null)
- Validation Rules:
  - `window_end` MUST ser `window_start + 1 hora`.
  - `request_count` MUST mantenerse entre 0 y 5 dentro de la ventana activa.
  - Se MUST rechazar nueva solicitud cuando `request_count = 5` para cuenta o IP.

## Reglas de integridad transaccional
- Para autorizar una accion sensible:
  1. Verificar desafio vigente, no bloqueado, no usado.
  2. Validar codigo hash y controlar contador de intentos.
  3. Marcar desafio como usado en exito o bloquear por 15 minutos al exceder 5 intentos.
  4. Cambiar estado de la accion sensible a `authorized` o `rejected`.
  5. Registrar evento de auditoria correspondiente.
- Si falla un paso critico, rollback para evitar estados inconsistentes.
- Para solicitud de desafios:
  1. Evaluar contador por cuenta e IP en ventana de 1 hora.
  2. Si cualquiera alcanza 5 solicitudes, rechazar con control de limitacion de velocidad.
  3. Solo crear desafio cuando ambos contadores esten por debajo del umbral.
