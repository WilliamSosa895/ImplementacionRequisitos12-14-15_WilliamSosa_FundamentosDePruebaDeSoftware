# Implementation Plan: Registro de usuario en pantalla de recuperación

**Branch**: `001-user-registration-option` | **Date**: 2026-03-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-user-registration-option/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Actualizar la pantalla principal de recuperación para incluir una opción de registro de usuario
en el mismo flujo visual. Se añade un formulario de registro (`email`, `password`,
`confirmPassword`) y el backend incorpora `POST /api/auth/register` con validación fuerte,
control de unicidad de email y hash seguro de contraseña con bcrypt. El diseño mantiene
compatibilidad con la recuperación existente y aplica prácticas OWASP de sanitización y manejo
seguro de errores.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: JavaScript (Node.js 20 LTS) + SQL (PostgreSQL 15)  
**Primary Dependencies**: Express, express-validator, bcrypt, pg, React 18  
**Storage**: PostgreSQL (tabla `users`)  
**Testing**: Jest + Supertest (backend), pruebas de UI/formulario en frontend  
**Target Platform**: Linux server + navegadores modernos
**Project Type**: Web application (frontend + backend API)  
**Performance Goals**: p95 < 500ms en `POST /api/auth/register` bajo carga moderada  
**Constraints**: Email único, password policy estricta, validaciones fuertes y sanitización, manejo seguro de errores  
**Scale/Scope**: Extensión del flujo de acceso principal para permitir alta de nuevos usuarios

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Security First**: PASS. Registro usa validación fuerte + sanitización, unicidad de email,
  password policy y hash bcrypt.
- **Transactional Reliability**: PASS. Alta de usuario se ejecuta de forma consistente con
  verificación de unicidad y persistencia segura en DB.
- **Layered Maintainability**: PASS. Backend mantiene separación routes/controllers/services/
  repositories/validators/middleware.
- **Operational Portability**: PASS. Configuración por entorno, persistencia en PostgreSQL y
  compatibilidad dockerizada existente.
- **Total Auditability**: PASS (N/A parcial). Esta feature no introduce nuevo flujo de
  restablecimiento; no degrada el esquema de auditoría existente y mantiene capacidad de
  trazabilidad.
- **OWASP Alignment**: PASS. Validación server-side, sanitización y errores seguros aplicados.

**Gate Status (Pre-Phase 0)**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/001-user-registration-option/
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
│   └── middleware/
└── tests/

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   └── validators/
└── tests/
```

**Structure Decision**: Se mantiene estructura web (backend + frontend) y se extiende el
frontend para convivir con dos formularios en la pantalla principal.

## Phase 0 Output Reference

- Investigación consolidada en [research.md](./research.md)
- Contexto técnico sin NEEDS CLARIFICATION

## Phase 1 Design Output Reference

- Modelo de datos en [data-model.md](./data-model.md)
- Contrato de endpoint de registro en [contracts/auth-register.openapi.yaml](./contracts/auth-register.openapi.yaml)
- Escenarios de prueba en [quickstart.md](./quickstart.md)

## Constitution Check (Post-Phase 1 Re-check)

- **Security First**: PASS.
- **Transactional Reliability**: PASS.
- **Layered Maintainability**: PASS.
- **Operational Portability**: PASS.
- **Total Auditability**: PASS (sin regresión sobre auditoría existente).
- **OWASP Alignment**: PASS.

**Gate Status (Post-Phase 1)**: PASS

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Ninguna | N/A | N/A |
