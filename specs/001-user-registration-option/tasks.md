# Tasks: Registro de usuario en pantalla de recuperación

**Input**: Design documents from `/specs/001-user-registration-option/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Se incluyen pruebas por solicitud explícita (registro exitoso, correo duplicado, contraseña inválida).

**Organization**: Tareas agrupadas por user story para implementación y validación independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura y base técnica para extender módulo existente

- [X] T001 Crear estructura de archivos de registro backend en backend/src/routes/authRegisterRoutes.js
- [X] T002 [P] Crear controlador de registro base en backend/src/controllers/authRegisterController.js
- [X] T003 [P] Crear servicio de registro base en backend/src/services/authRegisterService.js
- [X] T004 [P] Crear repositorio de usuarios para registro en backend/src/repositories/authRegisterRepository.js
- [X] T005 [P] Crear validador de registro base en backend/src/validators/authRegisterValidator.js
- [X] T006 [P] Crear cliente frontend para registro en frontend/src/services/authRegisterApi.js
- [X] T007 [P] Crear validador frontend de registro en frontend/src/validators/authRegisterFormValidator.js
- [X] T008 [P] Crear componente formulario de registro en frontend/src/components/RegisterForm.jsx

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Seguridad, validaciones y persistencia compartida obligatorias antes de historias

**⚠️ CRITICAL**: No iniciar user stories hasta completar esta fase

- [X] T009 Verificar/ajustar esquema `users` para `email` único en backend/migrations/005_users_register_constraints.sql
- [X] T010 [P] Implementar política de contraseña reutilizable en backend/src/validators/passwordPolicyValidator.js
- [X] T011 [P] Implementar sanitización de email (trim/normalize) en backend/src/validators/authRegisterValidator.js
- [X] T012 [P] Implementar utilitario de hash bcrypt para registro en backend/src/services/registerPasswordHashService.js
- [X] T013 Implementar manejo seguro de errores de registro en backend/src/middleware/registerErrorHandler.js
- [X] T014 [P] Integrar `POST /api/auth/register` en router principal backend/src/app.js
- [X] T015 [P] Agregar constantes/mensajes de validación de registro en backend/src/services/registerMessages.js

**Checkpoint**: Fundación lista para historias de usuario

---

## Phase 3: User Story 1 - Visualizar y acceder al registro desde recuperación (Priority: P1) 🎯 MVP

**Goal**: Mostrar opción de registro debajo del formulario de recuperación en la pantalla principal

**Independent Test**: Verificar que la pantalla de recuperación muestra la sección "¿No tienes cuenta?" y renderiza el formulario de registro al activar la opción

### Tests for User Story 1

- [X] T016 [P] [US1] Crear prueba de UI para sección de registro visible en frontend/tests/RecoveryScreenRegisterSection.test.js
- [X] T017 [P] [US1] Crear prueba de UI para toggle de formulario de registro en frontend/tests/RegisterFormToggle.test.js

### Implementation for User Story 1

- [X] T018 [US1] Modificar pantalla de recuperación para incluir sección de registro en frontend/src/pages/PasswordResetRequestPage.jsx
- [X] T019 [US1] Renderizar botón "Registrar usuario" y estado de despliegue en frontend/src/pages/PasswordResetRequestPage.jsx
- [X] T020 [US1] Integrar componente de registro debajo del formulario existente en frontend/src/pages/PasswordResetRequestPage.jsx
- [X] T021 [US1] Crear estilos/estructura básica del bloque de registro en frontend/src/components/RegisterForm.jsx

**Checkpoint**: US1 funcional y validable de forma independiente

---

## Phase 4: User Story 2 - Registrar usuario con validación de datos (Priority: P1)

**Goal**: Permitir alta de usuario con validación de email, password policy y confirmPassword

**Independent Test**: Registrar usuario válido y recibir confirmación, rechazar email inválido/confirmación no coincidente/contraseña inválida

### Tests for User Story 2

- [X] T022 [P] [US2] Crear prueba unitaria validador de registro backend en backend/tests/unit/authRegisterValidator.test.js
- [X] T023 [P] [US2] Crear prueba unitaria de política de contraseña en backend/tests/unit/registerPasswordPolicy.test.js
- [X] T024 [P] [US2] Crear prueba de integración registro exitoso en backend/tests/integration/authRegisterSuccess.integration.test.js
- [X] T025 [P] [US2] Crear prueba de integración contraseña inválida en backend/tests/integration/authRegisterInvalidPassword.integration.test.js
- [X] T026 [P] [US2] Crear prueba frontend validaciones de formulario en frontend/tests/RegisterFormValidation.test.js

### Implementation for User Story 2

- [X] T027 [US2] Implementar endpoint `POST /api/auth/register` en backend/src/routes/authRegisterRoutes.js
- [X] T028 [US2] Implementar controlador de registro en backend/src/controllers/authRegisterController.js
- [X] T029 [US2] Implementar servicio de registro (validar + hash + persistir) en backend/src/services/authRegisterService.js
- [X] T030 [US2] Implementar validador de entrada con express-validator en backend/src/validators/authRegisterValidator.js
- [X] T031 [US2] Implementar verificación de confirmPassword en backend/src/validators/authRegisterValidator.js
- [X] T032 [US2] Implementar hash bcrypt para password de registro en backend/src/services/registerPasswordHashService.js
- [X] T033 [US2] Implementar persistencia de nuevo usuario activo en backend/src/repositories/authRegisterRepository.js
- [X] T034 [US2] Implementar formulario de registro (email/password/confirmPassword) en frontend/src/components/RegisterForm.jsx
- [X] T035 [US2] Conectar formulario de registro con API en frontend/src/services/authRegisterApi.js
- [X] T036 [US2] Mostrar confirmación de registro exitoso en frontend/src/components/RegisterForm.jsx

**Checkpoint**: US2 completa y validada independientemente

---

## Phase 5: User Story 3 - Garantizar seguridad y unicidad del registro (Priority: P2)

**Goal**: Asegurar unicidad de email, sanitización y errores seguros del flujo de registro

**Independent Test**: Intentar registro con email duplicado y verificar rechazo seguro; validar sanitización y no exposición de errores internos

### Tests for User Story 3

- [X] T037 [P] [US3] Crear prueba de integración correo duplicado en backend/tests/integration/authRegisterDuplicateEmail.integration.test.js
- [X] T038 [P] [US3] Crear prueba de seguridad sanitización email en backend/tests/security/authRegisterSanitization.security.test.js
- [X] T039 [P] [US3] Crear prueba de seguridad manejo seguro de errores en backend/tests/security/authRegisterSafeErrors.security.test.js

### Implementation for User Story 3

- [X] T040 [US3] Implementar verificación explícita de unicidad email en backend/src/repositories/authRegisterRepository.js
- [X] T041 [US3] Mapear colisión única a respuesta controlada 409 en backend/src/services/authRegisterService.js
- [X] T042 [US3] Aplicar sanitización final de payload en backend/src/validators/authRegisterValidator.js
- [X] T043 [US3] Aplicar manejo seguro de errores en flujo de registro en backend/src/controllers/authRegisterController.js
- [X] T044 [US3] Evitar exposición de detalles internos en respuestas de registro en backend/src/middleware/registerErrorHandler.js

**Checkpoint**: US3 completa con controles de seguridad y consistencia

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad, documentación y verificación integral

- [X] T045 [P] Documentar endpoint de registro y ejemplos en docs/auth-register-api.md
- [X] T046 [P] Documentar reglas de validación y política de contraseña en docs/auth-register-security.md
- [X] T047 Ejecutar pruebas unitarias backend para registro en backend/tests/unit/
- [X] T048 Ejecutar pruebas integración backend para registro en backend/tests/integration/
- [X] T049 Ejecutar pruebas seguridad backend para registro en backend/tests/security/
- [X] T050 Ejecutar pruebas frontend del formulario de registro en frontend/tests/
- [X] T051 Verificar convivencia de recuperación + registro en la misma pantalla en specs/001-user-registration-option/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias
- **Foundational (Phase 2)**: Depende de Setup y bloquea historias
- **User Stories (Phase 3-5)**: Dependen de Foundational
- **Polish (Phase 6)**: Depende de user stories completadas

### User Story Dependencies

- **US1 (P1)**: Puede iniciar tras Foundational
- **US2 (P1)**: Depende de US1 para integración visual, pero backend puede avanzar en paralelo
- **US3 (P2)**: Depende de US2 para endurecimiento de unicidad/seguridad

### Within Each User Story

- Pruebas primero (deben fallar antes de implementar)
- Validadores y repositorios antes de servicios
- Servicios antes de controladores/rutas
- Integración frontend al final de cada historia

### Parallel Opportunities

- Tareas marcadas `[P]` pueden ejecutarse en paralelo por afectar archivos distintos
- Pruebas `[P]` de una misma historia pueden correrse en paralelo
- Frontend y backend de US2 pueden avanzar simultáneamente tras estabilizar contrato

---

## Parallel Example: User Story 2

```bash
# Pruebas US2 en paralelo
Task: "T022 backend/tests/unit/authRegisterValidator.test.js"
Task: "T023 backend/tests/unit/registerPasswordPolicy.test.js"
Task: "T024 backend/tests/integration/authRegisterSuccess.integration.test.js"
Task: "T025 backend/tests/integration/authRegisterInvalidPassword.integration.test.js"
Task: "T026 frontend/tests/RegisterFormValidation.test.js"

# Implementación US2 en paralelo por capas
Task: "T030 backend/src/validators/authRegisterValidator.js"
Task: "T032 backend/src/services/registerPasswordHashService.js"
Task: "T034 frontend/src/components/RegisterForm.jsx"
Task: "T035 frontend/src/services/authRegisterApi.js"
```

---

## Implementation Strategy

### MVP First

1. Completar Phase 1 y Phase 2
2. Completar US1 (sección de registro visible)
3. Completar US2 (registro funcional)
4. Validar flujo mínimo de alta de usuario

### Incremental Delivery

1. Setup + Foundational
2. US1 (UI integrada)
3. US2 (alta funcional)
4. US3 (endurecimiento de seguridad y unicidad)
5. Polish y validación final

### Parallel Team Strategy

1. Dev A: Backend registro (routes/controllers/services/repositories)
2. Dev B: Frontend integración en pantalla y formulario
3. Dev C: Pruebas y seguridad (unit/integration/security)

---

## Notes

- Formato checklist aplicado: `- [ ] T### [P?] [US?] Descripción con ruta`
- Incluye explícitamente: endpoint `POST /api/auth/register`, validador, unicidad, bcrypt, persistencia en PostgreSQL
- Cubre pruebas solicitadas: registro exitoso, correo duplicado, contraseña inválida
