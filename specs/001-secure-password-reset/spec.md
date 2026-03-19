# Feature Specification: RF-12 Restablecimiento seguro de contraseña mediante enlace temporal

**Feature Branch**: `001-secure-password-reset`  
**Created**: 2026-03-03  
**Status**: Draft  
**Input**: User description: "Crear la especificación base para RF-12: restablecimiento seguro de contraseña mediante enlace temporal"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Solicitar restablecimiento sin revelar existencia de cuenta (Priority: P1)

Como usuario registrado (estudiante o personal), quiero solicitar el restablecimiento de mi
contraseña con mi correo para iniciar la recuperación de acceso de forma segura.

**Why this priority**: Este paso habilita todo el proceso de recuperación y reduce bloqueos de acceso.

**Independent Test**: Puede probarse enviando solicitudes con correos válidos e inválidos y verificando que siempre se responde con mensaje genérico, que se aplica límite de solicitudes, y que solo para cuentas activas se genera un enlace temporal de restablecimiento.

**Acceptance Scenarios**:

1. **Given** un usuario ingresa un correo en "¿Olvidaste tu contraseña?", **When** envía la solicitud, **Then** el sistema devuelve un mensaje genérico sin confirmar si el correo existe.
2. **Given** el correo pertenece a una cuenta activa, **When** se procesa la solicitud, **Then** el sistema genera un token temporal seguro, guarda su hash, define expiración de 15 minutos y emite el envío del enlace de restablecimiento.
3. **Given** se supera el máximo de 5 solicitudes por hora por cuenta o IP, **When** se recibe una nueva solicitud, **Then** el sistema la rechaza de forma controlada y mantiene respuesta segura sin revelar estado de la cuenta.

---

### User Story 2 - Completar restablecimiento con token temporal (Priority: P1)

Como usuario registrado, quiero abrir el enlace recibido y definir una nueva contraseña para
recuperar el acceso a mi cuenta.

**Why this priority**: Es la entrega de valor principal del requerimiento RF-12: recuperar acceso.

**Independent Test**: Puede probarse usando un token válido y verificando validación de política de contraseña, actualización de contraseña, revocación del token y confirmación final al usuario.

**Acceptance Scenarios**:

1. **Given** un usuario abre el enlace con token válido dentro de 15 minutos, **When** ingresa nueva contraseña y confirmación válidas, **Then** el sistema actualiza la contraseña y confirma el restablecimiento.
2. **Given** la nueva contraseña no cumple política o no coincide con su confirmación, **When** el usuario intenta enviar el formulario, **Then** el sistema rechaza la operación e informa el motivo sin exponer datos sensibles.

---

### User Story 3 - Garantizar cierre seguro y trazabilidad del evento (Priority: P2)

Como organización, necesito que cada restablecimiento cierre riesgos de seguridad y deje trazabilidad completa para auditoría.

**Why this priority**: Asegura control de seguridad posterior al cambio de contraseña e investigación de incidentes.

**Independent Test**: Puede probarse confirmando que el token queda marcado como usado, las sesiones activas se invalidan y se registra evento de auditoría con los campos obligatorios.

**Acceptance Scenarios**:

1. **Given** un restablecimiento exitoso, **When** el sistema finaliza el proceso, **Then** marca el token como usado, invalida sesiones activas y registra auditoría con fecha/hora, IP, user agent y resultado.
2. **Given** un token expirado, ya usado o inválido, **When** el usuario intenta restablecer su contraseña, **Then** el sistema rechaza la operación sin condiciones de carrera ni reutilización del token.

---

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- Token expirado (más de 15 minutos) al abrir enlace de restablecimiento.
- Token ya utilizado previamente (intento de reutilización/replay).
- Dos solicitudes concurrentes para consumir el mismo token.
- Correo de solicitud con formato inválido o campos vacíos.
- Cuenta existente pero inactiva.
- Contraseña y confirmación no coinciden.
- Contraseña incumple una o más reglas de política.
- Exceso de solicitudes por hora por cuenta o por IP.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: El sistema MUST permitir que un usuario registrado solicite restablecimiento desde "¿Olvidaste tu contraseña?" ingresando su correo electrónico.
- **FR-002**: El sistema MUST responder con un mensaje genérico en todas las solicitudes para evitar revelar si el correo existe.
- **FR-003**: Si el correo corresponde a una cuenta activa, el sistema MUST generar un token de restablecimiento criptográficamente seguro.
- **FR-004**: El sistema MUST almacenar solo el hash del token de restablecimiento.
- **FR-005**: El sistema MUST establecer expiración del token a 15 minutos desde su emisión.
- **FR-006**: El sistema MUST enviar un enlace temporal de restablecimiento con el token al correo registrado.
- **FR-007**: El sistema MUST validar el token al abrir el enlace y antes de aceptar el cambio de contraseña.
- **FR-008**: El sistema MUST exigir y validar la política de contraseña: mínimo 12 caracteres, al menos una mayúscula, una minúscula, un número y un símbolo.
- **FR-009**: El sistema MUST requerir que la nueva contraseña y su confirmación coincidan exactamente.
- **FR-010**: El sistema MUST actualizar la contraseña del usuario solo cuando token y política sean válidos.
- **FR-011**: El sistema MUST garantizar que cada token solo pueda usarse una vez.
- **FR-012**: El sistema MUST marcar el token como usado inmediatamente después de un restablecimiento exitoso.
- **FR-013**: El sistema MUST invalidar todas las sesiones activas del usuario después del cambio de contraseña.
- **FR-014**: El sistema MUST aplicar rate limiting con máximo 5 solicitudes de restablecimiento por hora por cuenta o IP.
- **FR-015**: El sistema MUST registrar un evento de auditoría por cada intento de restablecimiento, exitoso o fallido.
- **FR-016**: El sistema MUST registrar en auditoría fecha/hora, dirección IP, user agent y resultado del intento.
- **FR-017**: Todos los endpoints del flujo de restablecimiento MUST aplicar validaciones fuertes de entrada.
- **FR-018**: El flujo de verificación y consumo del token MUST evitar condiciones de carrera en intentos concurrentes.

### Key Entities *(include if feature involves data)*

- **Usuario**: Cuenta registrada con estado (activa/inactiva), correo electrónico y credencial vigente.
- **Solicitud de Restablecimiento**: Evento de solicitud asociado a correo, IP, fecha/hora y resultado para control de tasa y seguimiento.
- **Token de Restablecimiento**: Credencial temporal con hash almacenado, fecha de expiración, estado (vigente/usado/revocado) y referencia al usuario.
- **Sesión Activa**: Sesión autenticada del usuario que debe invalidarse tras restablecimiento exitoso.
- **Evento de Auditoría**: Registro inmutable de acciones de restablecimiento con timestamp, IP, user agent, resultado y referencia de cuenta.

### Assumptions & Dependencies

- El módulo de envío de correo está disponible para emitir enlaces de restablecimiento.
- El sistema cuenta con mecanismo de invalidación global de sesiones de usuario.
- El usuario objetivo del flujo es únicamente usuario registrado y activo.
- El enlace de restablecimiento se considera entregado cuando el sistema confirma su despacho al servicio de correo.
- La solución debe respetar lineamientos de seguridad OWASP aplicables al flujo de recuperación de credenciales.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: 100% de las solicitudes de restablecimiento reciben mensaje genérico sin revelar existencia de cuenta.
- **SC-002**: 100% de los tokens de prueba expiran a los 15 minutos y son rechazados al intentar uso fuera de ventana.
- **SC-003**: 100% de los tokens de prueba son rechazados en segundo uso (single-use estricto).
- **SC-004**: 100% de los escenarios de prueba de límite de tasa bloquean la sexta solicitud dentro de una hora por cuenta o IP.
- **SC-005**: Al menos 95% de los usuarios con token válido completan el restablecimiento en un único intento.
- **SC-006**: 100% de los restablecimientos exitosos invalidan todas las sesiones activas del usuario afectado.
- **SC-007**: 100% de los intentos de restablecimiento generan evento de auditoría con fecha/hora, IP, user agent y resultado.
