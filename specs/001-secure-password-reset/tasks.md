# Tasks: RF-12 Restablecimiento seguro de contraseña

**Input**: Design documents from `/specs/001-secure-password-reset/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Se incluyen pruebas requeridas (unitarias, integración y seguridad) según solicitud.

**Organization**: Tasks agrupadas por historia de usuario para implementación y validación independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicialización del proyecto web (backend + frontend) y estructura base

- [X] T001 Crear estructura backend base en backend/src/routes/
- [X] T002 [P] Inicializar proyecto Express en backend/package.json
- [X] T003 [P] Inicializar proyecto React en frontend/package.json
- [X] T004 [P] Configurar variables de entorno en backend/.env.example
- [X] T005 [P] Configurar scripts de prueba/lint en backend/package.json
- [X] T006 [P] Configurar scripts de prueba/lint en frontend/package.json
- [X] T007 [P] Crear bootstrap de app Express en backend/src/app.js
- [X] T008 [P] Crear cliente HTTP frontend en frontend/src/services/apiClient.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Base de datos, seguridad compartida y componentes bloqueantes para todas las historias

**⚠️ CRITICAL**: Ninguna historia puede iniciar antes de completar esta fase

- [X] T009 Configurar conexión PostgreSQL en backend/src/repositories/db.js
- [X] T010 Crear migración tabla users en backend/migrations/001_create_users.sql
- [X] T011 [P] Crear migración tabla password_reset_tokens en backend/migrations/002_create_password_reset_tokens.sql
- [X] T012 [P] Crear migración tabla sessions en backend/migrations/003_create_sessions.sql
- [X] T013 [P] Crear migración tabla audit_log en backend/migrations/004_create_audit_log.sql
- [X] T014 Implementar middleware rate limiting (5/h por cuenta o IP) en backend/src/middleware/rateLimitMiddleware.js
- [X] T015 [P] Implementar validaciones fuertes de entrada base en backend/src/validators/commonValidators.js
- [X] T016 [P] Implementar utilidades crypto (randomBytes + SHA-256) en backend/src/services/tokenCryptoService.js
- [X] T017 [P] Implementar servicio SMTP base en backend/src/services/emailService.js
- [X] T018 [P] Implementar repositorio de auditoría base en backend/src/repositories/auditLogRepository.js
- [X] T019 [P] Implementar repositorio de sesiones base en backend/src/repositories/sessionsRepository.js
- [X] T020 Configurar manejo centralizado de errores en backend/src/middleware/errorHandler.js

**Checkpoint**: Fundación lista para implementar historias en paralelo

---

## Phase 3: User Story 1 - Solicitar restablecimiento sin revelar existencia de cuenta (Priority: P1) 🎯 MVP

**Goal**: Permitir solicitud de restablecimiento con respuesta genérica y emisión segura de token

**Independent Test**: Enviar solicitudes con correos válidos/inválidos y verificar respuesta neutra, emisión de token hash para cuentas activas y enforcement de rate limiting

### Tests for User Story 1

- [X] T021 [P] [US1] Crear prueba unitaria de generación de token seguro en backend/tests/unit/tokenCryptoService.test.js
- [X] T022 [P] [US1] Crear prueba unitaria de hash SHA-256 de token en backend/tests/unit/tokenHashing.test.js
- [X] T023 [P] [US1] Crear prueba de integración endpoint request (respuesta genérica) en backend/tests/integration/passwordResetRequest.integration.test.js
- [X] T024 [P] [US1] Crear prueba de seguridad de rate limiting en backend/tests/security/passwordResetRateLimit.security.test.js

### Implementation for User Story 1

- [X] T025 [P] [US1] Implementar repositorio de tokens de reset en backend/src/repositories/passwordResetTokenRepository.js
- [X] T026 [P] [US1] Implementar validador de solicitud de reset en backend/src/validators/passwordResetRequestValidator.js
- [X] T027 [US1] Implementar servicio de generación/almacenamiento de token en backend/src/services/passwordResetRequestService.js
- [X] T028 [US1] Implementar controlador de solicitud de reset en backend/src/controllers/passwordResetRequestController.js
- [X] T029 [US1] Implementar ruta POST /auth/password-reset/request en backend/src/routes/passwordResetRoutes.js
- [X] T030 [US1] Integrar envío de correo de reset en backend/src/services/emailService.js
- [X] T031 [US1] Registrar eventos de auditoría de solicitud en backend/src/services/passwordResetAuditService.js
- [X] T032 [US1] Crear formulario React de solicitud por correo en frontend/src/pages/PasswordResetRequestPage.jsx
- [X] T033 [US1] Conectar formulario de solicitud con API en frontend/src/services/passwordResetApi.js
- [X] T034 [US1] Agregar validación básica de email en cliente en frontend/src/validators/passwordResetRequestValidator.js

**Checkpoint**: US1 funcional y demostrable de forma independiente

---

## Phase 4: User Story 2 - Completar restablecimiento con token temporal (Priority: P1)

**Goal**: Validar token y política de contraseña para ejecutar cambio seguro

**Independent Test**: Consumir token válido y verificar actualización de contraseña; invalidar intento con token inválido/expirado o contraseña inválida

### Tests for User Story 2

- [X] T035 [P] [US2] Crear prueba unitaria de política de contraseña en backend/tests/unit/passwordPolicyValidator.test.js
- [X] T036 [P] [US2] Crear prueba de integración endpoint confirm (éxito) en backend/tests/integration/passwordResetConfirm.integration.test.js
- [X] T037 [P] [US2] Crear prueba de seguridad token expirado en backend/tests/security/passwordResetExpiredToken.security.test.js
- [X] T038 [P] [US2] Crear prueba de seguridad token inválido en backend/tests/security/passwordResetInvalidToken.security.test.js
- [X] T039 [P] [US2] Crear prueba de seguridad reutilización de token en backend/tests/security/passwordResetTokenReuse.security.test.js
- [X] T040 [P] [US2] Crear prueba de seguridad política de contraseña en backend/tests/security/passwordPolicy.security.test.js

### Implementation for User Story 2

- [X] T041 [P] [US2] Implementar validador de confirmación de reset en backend/src/validators/passwordResetConfirmValidator.js
- [X] T042 [P] [US2] Implementar servicio de hash de contraseñas con bcrypt en backend/src/services/passwordHashService.js
- [X] T043 [US2] Implementar servicio transaccional de confirmación de reset en backend/src/services/passwordResetConfirmService.js
- [X] T044 [US2] Implementar controlador de confirmación de reset en backend/src/controllers/passwordResetConfirmController.js
- [X] T045 [US2] Implementar ruta POST /auth/password-reset/confirm en backend/src/routes/passwordResetRoutes.js
- [X] T046 [US2] Crear formulario React de nueva contraseña en frontend/src/pages/PasswordResetConfirmPage.jsx
- [X] T047 [US2] Conectar formulario de nueva contraseña con API en frontend/src/services/passwordResetApi.js
- [X] T048 [US2] Agregar validaciones básicas de contraseña/confirmación en frontend/src/validators/passwordResetConfirmValidator.js

**Checkpoint**: US2 funcional y validable de manera independiente

---

## Phase 5: User Story 3 - Garantizar cierre seguro y trazabilidad del evento (Priority: P2)

**Goal**: Invalidar sesiones, auditar resultados y asegurar consistencia transaccional final

**Independent Test**: Verificar invalidación de sesiones y registro de auditoría completo en éxito/fallo

### Tests for User Story 3

- [X] T049 [P] [US3] Crear prueba de integración de invalidación de sesiones en backend/tests/integration/sessionInvalidation.integration.test.js
- [X] T050 [P] [US3] Crear prueba de integración de auditoría en backend/tests/integration/auditLog.integration.test.js
- [X] T051 [P] [US3] Crear prueba de concurrencia para consumo único de token en backend/tests/security/passwordResetConcurrency.security.test.js

### Implementation for User Story 3

- [X] T052 [US3] Implementar servicio de invalidación de sesiones activas en backend/src/services/sessionInvalidationService.js
- [X] T053 [US3] Implementar servicio de auditoría del flujo completo en backend/src/services/passwordResetAuditService.js
- [X] T054 [US3] Integrar invalidación de sesiones en confirmación de reset en backend/src/services/passwordResetConfirmService.js
- [X] T055 [US3] Integrar auditoría de éxito/fallo en endpoints de reset en backend/src/controllers/passwordResetRequestController.js
- [X] T056 [US3] Integrar auditoría de éxito/fallo en confirmación en backend/src/controllers/passwordResetConfirmController.js

**Checkpoint**: US3 completa con seguridad de cierre y trazabilidad auditada

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Endurecimiento final, documentación y validación integral

- [X] T057 [P] Documentar flujo y decisiones de seguridad en docs/password-reset-security.md
- [X] T058 [P] Añadir colección de pruebas de API en docs/password-reset-api-examples.md
- [X] T059 Ejecutar validación de quickstart en specs/001-secure-password-reset/quickstart.md
- [X] T060 Ejecutar suite unitaria backend en backend/tests/unit/
- [X] T061 Ejecutar suite de integración backend en backend/tests/integration/
- [X] T062 Ejecutar suite de seguridad backend en backend/tests/security/
- [X] T063 Ejecutar pruebas frontend formularios en frontend/tests/
- [X] T064 Verificar cumplimiento OWASP y checklist de seguridad en specs/001-secure-password-reset/checklists/requirements.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias
- **Foundational (Phase 2)**: Depende de Setup y bloquea historias
- **User Stories (Phase 3-5)**: Dependen de Foundational
- **Polish (Phase 6)**: Depende de historias completadas

### User Story Dependencies

- **US1 (P1)**: Inicia tras Foundational, sin dependencia de otras historias
- **US2 (P1)**: Inicia tras Foundational, reutiliza componentes de US1 (API/servicios)
- **US3 (P2)**: Inicia tras Foundational, integra US1 y US2 para cierre seguro

### Within Each User Story

- Pruebas primero (deben fallar antes de implementar)
- Validators y repositorios antes de servicios
- Servicios antes de controllers/routes
- Integración frontend al final de cada historia

### Parallel Opportunities

- Tareas `[P]` en Setup y Foundational pueden ejecutarse en paralelo
- Pruebas `[P]` de cada historia pueden ejecutarse en paralelo
- US1 frontend (`T032-T034`) puede avanzar en paralelo con backend (`T025-T031`) tras contrato estabilizado
- US2 frontend (`T046-T048`) puede avanzar en paralelo con backend (`T041-T045`)

---

## Parallel Example: User Story 1

```bash
# Tests US1 en paralelo
Task: "T021 backend/tests/unit/tokenCryptoService.test.js"
Task: "T022 backend/tests/unit/tokenHashing.test.js"
Task: "T023 backend/tests/integration/passwordResetRequest.integration.test.js"
Task: "T024 backend/tests/security/passwordResetRateLimit.security.test.js"

# Implementación US1 en paralelo por archivos distintos
Task: "T025 backend/src/repositories/passwordResetTokenRepository.js"
Task: "T026 backend/src/validators/passwordResetRequestValidator.js"
Task: "T032 frontend/src/pages/PasswordResetRequestPage.jsx"
Task: "T034 frontend/src/validators/passwordResetRequestValidator.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1 y Phase 2
2. Completar US1 (solicitud de restablecimiento)
3. Validar anti-enumeración, generación de token y rate limiting
4. Demostrar flujo de solicitud listo

### Incremental Delivery

1. Setup + Foundational
2. US1 (solicitud segura) → validar
3. US2 (confirmación y cambio de contraseña) → validar
4. US3 (invalidación de sesiones + auditoría completa) → validar
5. Polish final con todas las suites de prueba

### Parallel Team Strategy

1. Equipo completo en Setup + Foundational
2. Luego por frentes:
   - Dev A: backend US1/US2
   - Dev B: frontend US1/US2
   - Dev C: pruebas de seguridad + US3

---

## Notes

- Formato checklist aplicado a todas las tareas: `- [ ] T### [P?] [US?] Descripción con ruta`
- Tareas de pruebas incluidas por requerimiento explícito del usuario
- Cada historia mantiene criterio de prueba independiente
- Arquitectura backend alineada a: routes, controllers, services, repositories, validators, middleware
