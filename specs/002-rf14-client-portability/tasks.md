# Tasks: RF-14 Cliente multiplataforma para gestion de cuenta y recuperacion de contrasena

**Input**: Design documents from `/specs/002-rf14-client-portability/`  
**Prerequisites**: plan.md (required), spec.md (required)

**Tests**: Se incluyen tareas de prueba por plataforma para validar portabilidad (ISO 25010).

**Organization**: Tareas agrupadas por historia de usuario y por dimension de portabilidad.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Base comun para clientes multiplataforma

- [X] T001 Crear estructura `clients/cli/src/` y `clients/mobile/src/`
- [X] T002 [P] Definir contrato de configuracion externa compartida (`API_BASE_URL`, puertos, timeouts)
- [X] T003 [P] Crear utilidades comunes de cliente HTTP para CLI y movil
- [X] T004 [P] Documentar matriz inicial de plataformas soportadas (web/mobile/cli)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Asegurar contrato API y consistencia de respuestas

**CRITICAL**: Ningun cliente nuevo debe avanzar sin esta fase

- [X] T005 Confirmar contrato OpenAPI unico para `/auth/password-reset/request` y `/auth/password-reset/confirm`
- [X] T006 [P] Alinear errores JSON estandar (`status`, `code`, `message`) para consumo multiplataforma
- [X] T007 [P] Agregar pruebas de contrato backend para respuestas JSON estables
- [X] T008 Definir fixtures JSON compartidos para pruebas web/mobile/cli

**Checkpoint**: Contrato API listo para ser consumido por multiples clientes.

---

## Phase 3: User Story 1 - Cliente web consumiendo API estandar (Priority: P1)

**Goal**: Verificar que el cliente web actual cumple RF-14 sin rutas especiales

**Independent Test**: Ejecutar flujo RF-12 desde web usando solo endpoints REST estandar

### Tests for User Story 1

- [X] T009 [P] [US1] Prueba de contrato web para `request` y `confirm` con fixtures comunes
- [X] T010 [P] [US1] Prueba de manejo uniforme de `RATE_LIMITED` en web

### Implementation for User Story 1

- [X] T011 [US1] Revisar cliente web para eliminar cualquier acoplamiento a entorno fijo
- [X] T012 [US1] Consolidar lectura de `VITE_API_BASE_URL` y fallback seguro
- [X] T013 [US1] Actualizar documentacion de ejecucion web por entorno

**Checkpoint**: Web validado como cliente portable base.

---

## Phase 4: User Story 2 - Cliente movil para RF-12 (Priority: P1)

**Goal**: Habilitar recuperacion de contrasena desde app movil sobre API existente

**Independent Test**: Ejecutar solicitud y confirmacion desde movil contra mismo backend

### Tests for User Story 2

- [X] T014 [P] [US2] Prueba de solicitud de reset desde cliente movil
- [X] T015 [P] [US2] Prueba de confirmacion de reset desde cliente movil
- [X] T016 [P] [US2] Prueba de errores JSON estandar en movil (token invalido, rate limit)

### Implementation for User Story 2

- [X] T017 [US2] Crear servicio API movil para `/auth/password-reset/request`
- [X] T018 [US2] Crear servicio API movil para `/auth/password-reset/confirm`
- [X] T019 [US2] Implementar pantalla movil de solicitud de recuperacion
- [X] T020 [US2] Implementar pantalla movil de confirmacion de nueva contrasena
- [X] T021 [US2] Externalizar configuracion de API base URL en app movil

**Checkpoint**: Movil funcional sobre mismo contrato API.

---

## Phase 5: User Story 3 - Cliente CLI administrativo (Priority: P2)

**Goal**: Permitir operacion por linea de comandos reutilizando API REST

**Independent Test**: Ejecutar comandos CLI para solicitud/confirmacion con salida JSON y codigos de salida

### Tests for User Story 3

- [X] T022 [P] [US3] Prueba de comando CLI `reset request` (exito/error)
- [X] T023 [P] [US3] Prueba de comando CLI `reset confirm` (exito/error)
- [X] T024 [P] [US3] Prueba de codigos de salida CLI y formato JSON

### Implementation for User Story 3

- [X] T025 [US3] Crear comando CLI para solicitar recuperacion de contrasena
- [X] T026 [US3] Crear comando CLI para confirmar recuperacion de contrasena
- [X] T027 [US3] Implementar parser de argumentos y validaciones de entrada en CLI
- [X] T028 [US3] Externalizar configuracion CLI (`API_BASE_URL`, timeout) por variables/archivo
- [X] T029 [US3] Documentar uso CLI con ejemplos multiplataforma

**Checkpoint**: CLI funcional y reemplazable para operacion administrativa.

---

## Phase 6: Portability Validation (ISO 25010)

**Purpose**: Evidencia final de adaptabilidad, instalabilidad y reemplazabilidad

- [X] T030 [P] Ejecutar validacion de adaptabilidad: mismo backend para web, movil y CLI
- [X] T031 [P] Ejecutar validacion de instalabilidad CLI en 2 SO (Windows + Linux/macOS)
- [X] T032 [P] Ejecutar validacion de instalabilidad movil en 2 entornos (Android + iOS/emulador)
- [X] T033 Verificar reemplazabilidad: cambio de cliente sin modificar logica backend
- [X] T034 Verificar RB1-RB6 con evidencia trazable
- [X] T035 Actualizar documentacion final de portabilidad y quickstart por plataforma

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias
- **Foundational (Phase 2)**: Depende de Setup y bloquea historias
- **US1/US2/US3 (Phase 3-5)**: Dependen de Foundational
- **Validation (Phase 6)**: Depende de US1, US2 y US3

### Story Dependencies

- **US1 (P1)**: Base web y contrato
- **US2 (P1)**: Reutiliza contrato consolidado
- **US3 (P2)**: Reutiliza contrato consolidado

### Parallel Opportunities

- T002-T004 pueden ejecutarse en paralelo
- T006-T008 pueden ejecutarse en paralelo
- US2 y US3 pueden desarrollarse en paralelo despues de Foundational
- T030-T032 pueden ejecutarse en paralelo en fase de validacion

## Implementation Strategy

### MVP First

1. Completar Phase 1 y Phase 2
2. Confirmar US1 (web) con contrato estabilizado
3. Implementar US2 (movil) como segunda plataforma
4. Agregar US3 (CLI) para cerrar reemplazabilidad operativa
5. Ejecutar validaciones ISO 25010 y cerrar documentacion

## Notes

- RF-14 no reemplaza RF-12; lo extiende en portabilidad de cliente.
- Toda logica de seguridad y transaccion permanece en backend existente.
- Las configuraciones de red/entorno deben mantenerse externas al codigo en los 3 clientes.
