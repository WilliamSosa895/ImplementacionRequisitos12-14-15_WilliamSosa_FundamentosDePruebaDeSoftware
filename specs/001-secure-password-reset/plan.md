# Implementation Plan: RF-12 Restablecimiento seguro de contraseña

**Branch**: `001-secure-password-reset` | **Date**: 2026-03-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-secure-password-reset/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implementar un módulo de restablecimiento de contraseña seguro con enlace temporal,
respuesta anti-enumeración, token de un solo uso y expiración de 15 minutos. La solución
adopta backend en capas (routes/controllers/services/repositories/validators/middleware),
PostgreSQL para persistencia transaccional y React para formularios de solicitud y cambio de
contraseña. El diseño aplica controles OWASP: token con `crypto.randomBytes`, almacenamiento
de hash `SHA-256`, contraseña con `bcrypt`, rate limiting y auditoría integral.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: JavaScript (Node.js 20 LTS) + SQL (PostgreSQL 15)  
**Primary Dependencies**: Express, express-validator, bcrypt, pg, nodemailer (SMTP), React 18  
**Storage**: PostgreSQL (`users`, `password_reset_tokens`, `sessions`, `audit_log`)  
**Testing**: Jest + Supertest (backend), React Testing Library (frontend), pruebas de integración con PostgreSQL  
**Target Platform**: Linux server (contenedor Docker) + navegadores modernos para frontend
**Project Type**: Web application (frontend + backend API)  
**Performance Goals**: p95 < 500ms en solicitud de reset y p95 < 700ms en confirmación (sin contar latencia SMTP externa)  
**Constraints**: Token TTL 15 min, token de un solo uso, 5 solicitudes/hora por cuenta o IP, validación fuerte de entrada en todos los endpoints  
**Scale/Scope**: Flujo RF-12 para usuarios registrados del sistema (estudiante/personal), hasta decenas de miles de cuentas activas

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Security First**: PASS. Se define `crypto.randomBytes`, hash `SHA-256` para token,
  `bcrypt` para contraseña, expiración a 15 min, single-use, validación fuerte con
  `express-validator`, y rate limiting 5/h por cuenta o IP.
- **Transactional Reliability**: PASS. Confirmación de reset diseñada como transacción
  atómica para consumo de token + actualización de contraseña + invalidación de sesiones +
  auditoría, evitando condiciones de carrera.
- **Layered Maintainability**: PASS. Arquitectura backend explícita en capas: routes,
  controllers, services, repositories, validators y middleware.
- **Operational Portability**: PASS. Configuración por variables de entorno, migraciones
  versionadas de PostgreSQL y ejecución en Docker.
- **Total Auditability**: PASS. Auditoría estructurada con timestamp, IP, user agent,
  account reference y resultado para todos los eventos del flujo.
- **OWASP Alignment**: PASS. Diseño y pruebas contemplan controles de OWASP para
  recuperación de credenciales, anti-enumeración, manejo seguro de errores y protección
  contra abuso.

**Gate Status (Pre-Phase 0)**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/001-secure-password-reset/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
backend/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── validators/
│   ├── middleware/
│   └── app.js
├── migrations/
└── tests/
  ├── integration/
  └── security/

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   └── validators/
└── tests/
```

**Structure Decision**: Se adopta estructura de aplicación web con backend + frontend.
Backend implementa separación estricta por capas y frontend cubre formularios de solicitud y
restablecimiento con validaciones básicas de cliente.

## Phase 0 Output Reference

- Investigación consolidada en [research.md](./research.md)
- Todos los puntos de contexto técnico quedaron sin NEEDS CLARIFICATION

## Phase 1 Design Output Reference

- Modelo de datos en [data-model.md](./data-model.md)
- Contratos de API en [contracts/password-reset.openapi.yaml](./contracts/password-reset.openapi.yaml)
- Escenarios de ejecución en [quickstart.md](./quickstart.md)

## Constitution Check (Post-Phase 1 Re-check)

- **Security First**: PASS (controles reflejados en modelo, contratos y quickstart).
- **Transactional Reliability**: PASS (consumo atómico de token modelado y probado).
- **Layered Maintainability**: PASS (capas y responsabilidades definidas).
- **Operational Portability**: PASS (migraciones, env vars y Docker definidos).
- **Total Auditability**: PASS (eventos y campos obligatorios explicitados).
- **OWASP Alignment**: PASS (controles y pruebas trazables en artefactos).

**Gate Status (Post-Phase 1)**: PASS

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Ninguna | N/A | N/A |
