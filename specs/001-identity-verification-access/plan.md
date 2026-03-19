# Implementation Plan: RF-15 Verificacion de identidad y gestion segura de acceso

**Branch**: `001-identity-verification-access` | **Date**: 2026-03-18 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-identity-verification-access/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Extender RF-12 y RF-14 para exigir verificacion de identidad previa en acciones sensibles de
cuenta (cambio de contrasena, recuperacion de contrasena, actualizacion de correo, cierre de
sesiones activas y desbloqueo de cuenta). El enfoque implementa un desafio temporal de
verificacion reutilizable por web, movil y CLI con controles reforzados: vigencia exacta de 15
minutos, single-use, bloqueo temporal de 15 minutos tras 5 fallos consecutivos, rate limiting
de 5 solicitudes/hora por cuenta o IP, auditoria estructurada obligatoria y recuperacion
controlada ante fallos temporales.

## Technical Context

**Language/Version**: JavaScript (Node.js 20 LTS), SQL (PostgreSQL 15), React 18  
**Primary Dependencies**: Express, express-validator, pg, nodemailer, React, Vite, Node test runner/Jest  
**Storage**: PostgreSQL (tablas de cuentas, sesiones, auditoria y desafios de verificacion)  
**Testing**: Jest + Supertest (backend), pruebas de contrato web, pruebas Node para cliente movil y CLI  
**Target Platform**: Linux en contenedores Docker, navegadores modernos, cliente movil adaptador (React Native/Expo), CLI Node.js
**Project Type**: Aplicacion web + API + clientes multiplataforma (mobile adapter + CLI)  
**Performance Goals**: p95 < 500ms para solicitud de desafio y p95 < 700ms para validacion de codigo (sin incluir latencia externa de entrega)  
**Constraints**: TTL 15 minutos exactos, single-use, 5 intentos fallidos maximos con bloqueo de 15 minutos, 5 solicitudes/hora por cuenta o IP, auditoria obligatoria con IP/user agent/cuenta/resultado, mensajes neutrales y alineacion OWASP ASVS + Top 10  
**Scale/Scope**: Usuarios activos de la plataforma en flujos de cuenta sensible con equivalencia funcional en web, movil y CLI

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Seguridad Primero**: PASS. Se cubren TTL de 15 minutos, single-use, validacion estricta,
  limitacion de 5 solicitudes/hora por cuenta o IP, y controles alineados a OWASP.
- **II. Confiabilidad Transaccional**: PASS. La validacion y consumo de desafio se define con
  garantias atomicas y proteccion contra condiciones de carrera.
- **III. Mantenibilidad por Capas**: PASS. Se mantiene separacion explicita por routes,
  controllers, services y repositories.
- **IV. Portabilidad Operativa**: PASS. Se conserva configuracion por variables de entorno,
  migraciones PostgreSQL versionadas y ejecucion reproducible en Docker.
- **V. Auditabilidad Total**: PASS. Se exigen eventos estructurados con fecha/hora, IP,
  user agent, cuenta y resultado.
- **OWASP Alignment**: PASS. Se incorpora evidencia de cumplimiento en pruebas de seguridad,
  validaciones de entrada, respuestas neutrales y revisiones de calidad.

**Gate Status (Pre-Phase 0)**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/001-identity-verification-access/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── validators/
│   └── middleware/
├── migrations/
└── tests/
  ├── integration/
  ├── security/
  └── unit/

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   └── validators/
└── tests/

clients/
├── shared/
│   └── fixtures/
├── mobile/
│   ├── src/
│   │   ├── services/
│   │   └── screens/
│   └── tests/
└── cli/
  ├── src/
  │   ├── commands/
  │   └── *.js
  └── tests/
```

**Structure Decision**: Se mantiene la arquitectura web + API existente y se extiende el
dominio de backend para desafios de verificacion de identidad, preservando consumo
multiplataforma sobre el mismo contrato y reutilizando `clients/shared/fixtures` para
paridad de respuestas entre web, movil y CLI.

## Phase 0 Output Reference

- Investigacion consolidada en [research.md](./research.md)
- No quedan elementos con NEEDS CLARIFICATION

## Phase 1 Design Output Reference

- Modelo de datos en [data-model.md](./data-model.md)
- Contratos de API en [contracts/identity-verification.openapi.yaml](./contracts/identity-verification.openapi.yaml)
- Escenarios de ejecucion en [quickstart.md](./quickstart.md)

## Constitution Check (Post-Phase 1 Re-check)

- **I. Seguridad Primero**: PASS (TTL de 15 minutos, bloqueo 5 fallos/15 minutos, rate limit 5/h por cuenta o IP y respuestas neutrales definidos en spec y contratos).
- **II. Confiabilidad Transaccional**: PASS (reglas de consumo atomico y guardas de consistencia ante fallo temporal documentadas en modelo).
- **III. Mantenibilidad por Capas**: PASS (limites por capa y estructura de implementacion mantenidos).
- **IV. Portabilidad Operativa**: PASS (variables de entorno, migraciones y Docker conservados sin dependencia de plataforma cliente).
- **V. Auditabilidad Total**: PASS (campos obligatorios de auditoria: fecha/hora, IP, user agent, cuenta y resultado en diseno y validacion).
- **OWASP Alignment**: PASS (controles OWASP incorporados en validacion de entradas, neutralidad de mensajes y criterios de prueba de seguridad).

**Gate Status (Post-Phase 1)**: PASS

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Ninguna | N/A | N/A |
