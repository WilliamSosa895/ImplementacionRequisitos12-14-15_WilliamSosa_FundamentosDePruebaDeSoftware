# Tasks: RF-15 Verificacion de identidad y gestion segura de acceso

**Input**: Design documents from `/specs/001-identity-verification-access/`  
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Se incluyen tareas de prueba por solicitud explicita de validacion funcional, seguridad, usabilidad y fiabilidad.

**Organization**: Tareas agrupadas por historia de usuario para implementacion y validacion independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura base para el flujo RF-15 en backend y clientes.

- [X] T001 Crear rutas base RF-15 en `backend/src/routes/identityVerificationRoutes.js`
- [X] T002 [P] Crear controlador base RF-15 en `backend/src/controllers/identityVerificationController.js`
- [X] T003 [P] Crear servicio base RF-15 en `backend/src/services/identityVerificationService.js`
- [X] T004 [P] Crear repositorio base RF-15 en `backend/src/repositories/identityVerificationRepository.js`
- [X] T005 [P] Crear validador base RF-15 en `backend/src/validators/identityVerificationValidator.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Fundacion de datos, contrato y capacidades de seguridad compartidas.

**CRITICAL**: Ninguna historia puede iniciar antes de completar esta fase.

- [X] T006 Crear migracion de desafios de verificacion en `backend/migrations/006_create_identity_verification_challenges.sql`
- [X] T007 [P] Crear migracion de solicitudes de accion sensible en `backend/migrations/007_create_sensitive_action_requests.sql`
- [X] T008 [P] Crear migracion de auditoria RF-15 en `backend/migrations/008_create_verification_audit_events.sql`
- [X] T009 [P] Crear migracion de ventanas de limitacion de velocidad en `backend/migrations/009_create_verification_rate_limit_windows.sql`
- [X] T010 Implementar utilidades de codigo temporal (6 digitos + hash) en `backend/src/services/verificationCodeService.js`
- [X] T011 [P] Implementar control de intentos y bloqueo temporal en `backend/src/services/verificationAttemptsService.js`
- [X] T012 [P] Implementar repositorio de limitacion por cuenta/IP en `backend/src/repositories/verificationRateLimitRepository.js`
- [X] T013 [P] Implementar repositorio de auditoria RF-15 en `backend/src/repositories/verificationAuditRepository.js`
- [X] T014 Implementar servicio de integridad de auditoria RF-15 en `backend/src/services/verificationAuditIntegrityService.js`
- [X] T015 Integrar rutas RF-15 en `backend/src/app.js`
- [X] T016 Definir fixtures compartidos de respuestas RF-15 en `clients/shared/fixtures/identity-verification-response-fixtures.json`
- [X] T075 [P] Ejecutar revision de cumplimiento CR-001..CR-005 previa a implementacion en `docs/identity-verification-compliance-pre-implementation.md`

**Checkpoint**: Base de datos, seguridad transversal y contrato interno listos para historias.

---

## Phase 3: User Story 1 - Verificar identidad antes de accion sensible (Priority: P1) 🎯 MVP

**Goal**: Exigir verificacion de identidad previa y autorizar accion sensible solo tras validacion exitosa.

**Independent Test**: Solicitar desafio y validar codigo vigente para autorizar una accion sensible sin bypass.

### Tests for User Story 1

- [X] T017 [P] [US1] Crear prueba de contrato para `POST /auth/identity-verification/challenges` en `backend/tests/integration/identityVerificationChallenge.integration.test.js`
- [X] T018 [P] [US1] Crear prueba de contrato para `POST /auth/identity-verification/validate` en `backend/tests/integration/identityVerificationValidate.integration.test.js`
- [X] T019 [P] [US1] Crear prueba de single-use del codigo en `backend/tests/security/identityVerificationSingleUse.security.test.js`
- [X] T020 [P] [US1] Crear prueba de vigencia exacta de 15 minutos en `backend/tests/security/identityVerificationTtlWindow.security.test.js`
- [X] T021 [P] [US1] Crear prueba de performance p95 para solicitud de desafio (<500ms) en `backend/tests/performance/identityVerificationChallenge.performance.test.js`
- [X] T022 [P] [US1] Crear prueba de performance p95 para validacion de codigo (<700ms) en `backend/tests/performance/identityVerificationValidate.performance.test.js`

### Implementation for User Story 1

- [X] T023 [US1] Implementar emision de desafio con TTL de 15 minutos en `backend/src/services/identityVerificationService.js`
- [X] T024 [US1] Implementar envio de codigo por correo en `backend/src/services/identityVerificationNotificationService.js`
- [X] T025 [US1] Implementar validacion de codigo y autorizacion de accion en `backend/src/services/identityVerificationService.js`
- [X] T026 [US1] Implementar endpoints RF-15 en `backend/src/controllers/identityVerificationController.js`
- [X] T027 [US1] Exponer rutas RF-15 en `backend/src/routes/identityVerificationRoutes.js`
- [X] T028 [US1] Implementar cliente web para solicitud y validacion RF-15 en `frontend/src/services/identityVerificationApi.js`
- [X] T029 [US1] Implementar medicion de exito en primer intento para verificacion RF-15 en `backend/src/services/identityVerificationMetricsService.js`
- [X] T030 [US1] Integrar registro de metrica SC-005 en `backend/src/services/identityVerificationService.js`

**Checkpoint**: US1 funcional, demostrable y testeable de manera independiente.

---

## Phase 4: User Story 2 - Gestionar errores y protecciones del codigo (Priority: P1)

**Goal**: Gestionar errores de validacion, bloqueo temporal, reintento controlado y limitacion de velocidad.

**Independent Test**: Forzar codigo invalido/expirado, 5 fallos consecutivos, fallos temporales y exceso de 5 solicitudes/hora por cuenta o IP, verificando rechazo consistente y estado seguro.

### Tests for User Story 2

- [X] T031 [P] [US2] Crear prueba de codigo incorrecto en `backend/tests/security/identityVerificationInvalidCode.security.test.js`
- [X] T032 [P] [US2] Crear prueba de codigo expirado en `backend/tests/security/identityVerificationExpiredCode.security.test.js`
- [X] T033 [P] [US2] Crear prueba de bloqueo temporal tras 5 fallos en `backend/tests/security/identityVerificationAttemptsExceeded.security.test.js`
- [X] T034 [P] [US2] Crear prueba de ventana exacta de bloqueo de 15 minutos en `backend/tests/security/identityVerificationLockWindow.security.test.js`
- [X] T035 [P] [US2] Crear prueba de recuperabilidad por fallo temporal de envio en `backend/tests/integration/identityVerificationDeliveryRetry.integration.test.js`
- [X] T036 [P] [US2] Crear prueba de recuperabilidad por fallo temporal de validacion en `backend/tests/integration/identityVerificationValidationRetry.integration.test.js`
- [X] T037 [P] [US2] Crear prueba de limitacion de velocidad por cuenta (5/h) en `backend/tests/security/identityVerificationRateLimitByAccount.security.test.js`
- [X] T038 [P] [US2] Crear prueba de limitacion de velocidad por IP (5/h) en `backend/tests/security/identityVerificationRateLimitByIp.security.test.js`
- [X] T039 [P] [US2] Crear prueba de integridad de auditoria obligatoria en `backend/tests/integration/identityVerificationAuditIntegrity.integration.test.js`
- [X] T040 [P] [US2] Crear prueba de mensajes web para errores RF-15 en `frontend/tests/identityVerificationErrorMessages.test.js`
- [X] T069 [P] [US2] Crear prueba de respuesta accionable de error (`code`, `message`, `nextAction`) en `backend/tests/integration/identityVerificationActionableError.integration.test.js`

### Implementation for User Story 2

- [X] T041 [US2] Implementar codigos de error RF-15 en `backend/src/services/identityVerificationErrors.js`
- [X] T042 [US2] Implementar validaciones de entrada RF-15 en `backend/src/validators/identityVerificationValidator.js`
- [X] T043 [US2] Implementar politica de reintento controlado en `backend/src/services/identityVerificationRetryService.js`
- [X] T044 [US2] Implementar limitacion de velocidad de desafios (5/h por cuenta o IP) en `backend/src/services/verificationRateLimitService.js`
- [X] T045 [US2] Integrar limitacion de velocidad y bloqueo temporal en `backend/src/services/identityVerificationService.js`
- [X] T046 [US2] Implementar validacion de completitud de auditoria en `backend/src/services/identityVerificationAuditService.js`
- [X] T070 [US2] Implementar campo `nextAction` en respuestas de error RF-15 en `backend/src/services/identityVerificationErrors.js`

**Checkpoint**: US2 cubre FR-008, FR-014 y FR-015 con comportamiento seguro y predecible.

---

## Phase 5: User Story 3 - Consistencia multiplataforma y auditoria (Priority: P2)

**Goal**: Asegurar equivalencia funcional web/movil/CLI y trazabilidad completa de auditoria.

**Independent Test**: Ejecutar escenarios de exito/error/limitacion/reintento en web, movil y CLI y comprobar equivalencia de resultados y auditoria completa.

### Tests for User Story 3

- [X] T047 [P] [US3] Crear prueba de contrato web RF-15 en `frontend/tests/identityVerification.contract.test.js`
- [X] T048 [P] [US3] Crear prueba de flujo movil RF-15 en `clients/mobile/tests/identityVerificationFlow.test.js`
- [X] T049 [P] [US3] Crear prueba de flujo CLI RF-15 en `clients/cli/tests/identityVerificationFlow.test.js`
- [X] T050 [P] [US3] Crear prueba de auditoria RF-15 en `backend/tests/integration/identityVerificationAudit.integration.test.js`
- [X] T051 [P] [US3] Crear prueba de recuperabilidad movil ante fallo temporal en `clients/mobile/tests/identityVerificationRecovery.test.js`
- [X] T052 [P] [US3] Crear prueba de recuperabilidad CLI ante fallo temporal en `clients/cli/tests/identityVerificationRecovery.test.js`
- [X] T053 [P] [US3] Crear prueba de paridad multiplataforma para `RATE_LIMIT_EXCEEDED` en `clients/shared/tests/identityVerificationRateLimitParity.contract.test.js`
- [X] T071 [P] [US3] Crear prueba de equivalencia por categoria de resultado (exito/error/bloqueo/limitacion) en `clients/shared/tests/identityVerificationOutcomeCategoryParity.contract.test.js`

### Implementation for User Story 3

- [X] T054 [US3] Implementar servicio movil RF-15 con estados de reintento y limite en `clients/mobile/src/services/identityVerificationApi.js`
- [X] T055 [US3] Implementar comandos CLI RF-15 (`verify request`, `verify confirm`) en `clients/cli/src/commands/identityVerificationCommands.js`
- [X] T056 [US3] Integrar parser CLI RF-15 en `clients/cli/src/argParser.js`
- [X] T057 [US3] Implementar mensajes distinguibles de error/reintento en movil en `clients/mobile/src/screens/identityVerificationScreenModel.js`
- [X] T058 [US3] Implementar mensajes distinguibles de error/reintento en CLI en `clients/cli/src/cliRunner.js`
- [X] T072 [US3] Implementar matriz compartida de categorias de resultado para paridad en `clients/shared/fixtures/identity-verification-outcome-category-matrix.json`

**Checkpoint**: US3 demuestra equivalencia multiplataforma y trazabilidad auditada.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad, evidencia ISO 25010 y reporte de cumplimiento.

- [X] T059 [P] Documentar flujo RF-15 en `docs/identity-verification-runtime.md`
- [X] T060 [P] Documentar matriz de equivalencia multiplataforma en `docs/identity-verification-platform-matrix.md`
- [X] T061 Ejecutar suites RF-15 backend/frontend/clientes en `backend/tests/`, `frontend/tests/`, `clients/mobile/tests/` y `clients/cli/tests/`
- [X] T062 Verificar criterios ISO 25010 y evidencia trazable en `specs/001-identity-verification-access/quickstart.md`
- [X] T063 [P] Generar evidencia explicita de FR-014/QR-007/SC-007 en `docs/identity-verification-reliability-report.md`
- [X] T064 [P] Generar evidencia explicita de FR-015/QR-008/SC-008 en `docs/identity-verification-security-rate-limit-report.md`
- [X] T065 Ejecutar escenario integral de fallos temporales, limitacion de velocidad y rollover de ventana en `specs/001-identity-verification-access/quickstart.md`
- [X] T066 [P] Ejecutar benchmark de endpoints RF-15 y registrar p95 en `docs/identity-verification-performance-report.md`
- [X] T067 [P] Ejecutar medicion de SC-005 (exito en primer intento) y registrar resultados en `docs/identity-verification-sc005-report.md`
- [X] T068 Verificar cumplimiento conjunto de performance y SC-005 en `specs/001-identity-verification-access/quickstart.md`
- [X] T073 [P] Definir protocolo de medicion de claridad de flujo (SC-011) en `docs/identity-verification-usability-protocol.md`
- [X] T074 Ejecutar medicion SC-011 y registrar resultados de satisfaccion (escala 1-5) en `docs/identity-verification-usability-report.md`
- [X] T076 Ejecutar revision de cumplimiento CR-001..CR-005 previa a merge en `docs/identity-verification-compliance-pre-merge.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias.
- **Foundational (Phase 2)**: Depende de Setup y bloquea todas las historias.
- **US1 (Phase 3)**: Depende de Foundational.
- **US2 (Phase 4)**: Depende de US1 para reutilizar flujo base de desafio/validacion.
- **US3 (Phase 5)**: Depende de US1 y US2 para validar paridad completa.
- **Polish (Phase 6)**: Depende de US1, US2 y US3 completadas.

### Story Dependencies

- **US1 (P1)**: Base del control de verificacion para acciones sensibles.
- **US2 (P1)**: Extiende US1 con protecciones, recuperacion y rate limiting.
- **US3 (P2)**: Reutiliza capacidades de US1/US2 para equivalencia multiplataforma y auditoria.

### Parallel Opportunities

- T002-T005 pueden ejecutarse en paralelo.
- T007-T009 y T011-T013 pueden ejecutarse en paralelo.
- T017-T022 pueden ejecutarse en paralelo.
- T031-T040 pueden ejecutarse en paralelo dentro de US2.
- T043-T046 y T069-T070 pueden ejecutarse en paralelo dentro de US2.
- T047-T053 y T071 pueden ejecutarse en paralelo por plataforma dentro de US3.
- T059, T060, T063, T064, T066, T067 y T073 pueden ejecutarse en paralelo.

## Parallel Example: User Story 1

```bash
Task: "T017 backend/tests/integration/identityVerificationChallenge.integration.test.js"
Task: "T018 backend/tests/integration/identityVerificationValidate.integration.test.js"
Task: "T019 backend/tests/security/identityVerificationSingleUse.security.test.js"
Task: "T020 backend/tests/security/identityVerificationTtlWindow.security.test.js"
Task: "T021 backend/tests/performance/identityVerificationChallenge.performance.test.js"
Task: "T022 backend/tests/performance/identityVerificationValidate.performance.test.js"
```

## Parallel Example: User Story 2

```bash
Task: "T031 backend/tests/security/identityVerificationInvalidCode.security.test.js"
Task: "T036 backend/tests/integration/identityVerificationValidationRetry.integration.test.js"
Task: "T037 backend/tests/security/identityVerificationRateLimitByAccount.security.test.js"
Task: "T038 backend/tests/security/identityVerificationRateLimitByIp.security.test.js"
Task: "T069 backend/tests/integration/identityVerificationActionableError.integration.test.js"
```

## Parallel Example: User Story 3

```bash
Task: "T048 clients/mobile/tests/identityVerificationFlow.test.js"
Task: "T049 clients/cli/tests/identityVerificationFlow.test.js"
Task: "T051 clients/mobile/tests/identityVerificationRecovery.test.js"
Task: "T052 clients/cli/tests/identityVerificationRecovery.test.js"
Task: "T053 clients/shared/tests/identityVerificationRateLimitParity.contract.test.js"
Task: "T071 clients/shared/tests/identityVerificationOutcomeCategoryParity.contract.test.js"
```

## Implementation Strategy

### MVP First

1. Completar Phase 1 y Phase 2.
2. Completar US1 (Phase 3) y validar contrato + seguridad base.
3. Presentar MVP con verificacion obligatoria para accion sensible.

### Incremental Delivery

1. Setup + Foundational.
2. US1 (verificacion previa y autorizacion condicionada).
3. US2 (errores, bloqueo, recuperabilidad y limitacion de velocidad).
4. US3 (paridad multiplataforma y auditoria completa).
5. Polish con evidencia ISO 25010 y reportes de cumplimiento.

## Notes

- Todas las tareas siguen formato checklist estricto: `- [ ] T### [P?] [US?] Descripcion con ruta`.
- FR-014/QR-007/SC-007 quedan cubiertos explicitamente por T035, T036, T043, T045, T051, T052, T063 y T065.
- FR-015/QR-008/SC-008 quedan cubiertos explicitamente por T009, T012, T037, T038, T044, T046, T053, T064 y T065.
- Performance goals p95 (<500ms challenge, <700ms validate) quedan cubiertos por T021, T022, T066 y T068.
- SC-005 queda cubierto explicitamente por T029, T030, T067 y T068.
- SC-009 queda cubierto explicitamente por T040, T069 y T070.
- SC-010 queda cubierto explicitamente por T053, T071 y T072.
- SC-011 queda cubierto explicitamente por T073 y T074.
- SC-012 queda cubierto explicitamente por T075 y T076.
- CR-001..CR-005 quedan cubiertos explicitamente por T075 y T076.
