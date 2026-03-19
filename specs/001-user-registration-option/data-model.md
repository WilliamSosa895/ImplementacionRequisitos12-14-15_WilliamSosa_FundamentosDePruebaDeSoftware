# Data Model: Registro en pantalla de recuperación

## Entidad: users
- Purpose: Almacena usuarios registrados que pueden autenticarse y usar recuperación.
- Fields:
  - `id` (UUID, PK)
  - `email` (varchar(255), unique, not null)
  - `password_hash` (varchar, not null)
  - `created_at` (timestamp, not null, default now)
  - `active` (boolean, not null, default true)
- Validation Rules:
  - `email` MUST cumplir formato válido y longitud <= 255.
  - `email` MUST ser único.
  - `password_hash` MUST existir solo tras aplicar bcrypt.
- Relationships:
  - Reutilizada por flujo de recuperación existente.

## Entidad lógica: registration_request
- Purpose: Representa payload de entrada para alta de usuario.
- Fields:
  - `email` (string)
  - `password` (string)
  - `confirmPassword` (string)
- Validation Rules:
  - `email`: formato válido, longitud máxima 255.
  - `password`: mínimo 12, mayúscula, minúscula, número, símbolo.
  - `confirmPassword`: coincide exactamente con `password`.

## Reglas transaccionales
- Al registrar usuario:
  1. Validar payload y sanitizar email.
  2. Verificar unicidad por aplicación + constraint DB.
  3. Generar `password_hash` con bcrypt.
  4. Insertar usuario activo.
- Si falla cualquier paso, rollback y respuesta segura.
