# Implementation Plan: RF-14 Cliente multiplataforma para gestion de cuenta y recuperacion de contrasena

**Branch**: `002-rf14-client-portability` | **Date**: 2026-03-10 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/002-rf14-client-portability/spec.md`

## Summary

Extender el sistema actual para habilitar consumo multiplataforma de la gestion de cuenta y
recuperacion de contrasena (RF-12) desde web, movil y CLI, manteniendo una unica logica central
en backend REST. La estrategia se basa en reutilizar contratos API existentes, agregar clientes
adaptadores por plataforma y reforzar instalacion/configuracion por entorno para evaluar
portabilidad (adaptabilidad, instalabilidad, reemplazabilidad) segun ISO 25010.

## Technical Context

**Language/Version**: JavaScript (Node.js 20 LTS), SQL (PostgreSQL 15), React 18, cliente movil (React Native/Expo), cliente CLI (Node.js)  
**Primary Dependencies**: Express, pg, nodemailer, React, fetch/HTTP client, parser CLI (ej. commander/yargs)  
**Storage**: PostgreSQL (tablas actuales de RF-12 y RF-13)  
**Testing**: Jest/Supertest backend, pruebas de cliente web existentes, pruebas de integracion para CLI/movil  
**Target Platform**: Linux container para backend, navegador web, Android/iOS para movil, Windows/Linux/macOS para CLI  
**Project Type**: Web app + API + clientes adicionales (mobile app + CLI)  
**Performance Goals**: Mantener p95 RF-12 actual; overhead por cliente <= 10% sobre baseline API  
**Constraints**: Mismos endpoints para todas las plataformas, respuestas JSON estandar, configuracion externa obligatoria, sin duplicar logica de negocio  
**Scale/Scope**: Portabilidad de operaciones de cuenta y recuperacion para usuarios registrados y soporte operativo interno

## Constitution Check

- **Seguridad Primero**: PASS. RF-14 reutiliza controles de RF-12 y no introduce bypass de validaciones backend.
- **Confiabilidad Transaccional**: PASS. Transacciones y consumo atomico de token permanecen en backend central.
- **Mantenibilidad por Capas**: PASS. Clientes adicionales consumen API; no se mueve logica de negocio fuera del backend.
- **Portabilidad Operativa**: PASS. Configuracion por entorno y Docker ya establecidos; RF-14 amplifica en clientes.
- **Auditabilidad Total**: PASS. Operaciones de recuperacion siguen trazabilidad centralizada en auditoria.

**Gate Status (Pre-Phase 0)**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/002-rf14-client-portability/
├── plan.md
├── spec.md
└── tasks.md
```

### Source Code (planned)

```text
backend/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   └── middleware/

frontend/
├── src/
│   ├── pages/
│   └── services/

clients/
├── mobile/
│   ├── src/
│   └── package.json
└── cli/
    ├── src/
    └── package.json
```

**Structure Decision**: Mantener backend y frontend existentes, agregar `clients/mobile` y
`clients/cli` como consumidores de API REST con configuracion externa.

## Delivery Phases

1. **Phase 0 - Contract Alignment**: Normalizar contratos REST/JSON para consumo agnostico.
2. **Phase 1 - CLI Client**: Implementar comandos de solicitud y confirmacion de recuperacion.
3. **Phase 2 - Mobile Client**: Implementar pantallas/servicios equivalentes para RF-12.
4. **Phase 3 - Portability Validation**: Ejecutar pruebas cruzadas de SO y checklist ISO 25010.

## Risks and Mitigations

- **Riesgo**: Divergencia de comportamiento entre clientes.  
  **Mitigacion**: Pruebas de contrato compartidas y fixtures JSON comunes.
- **Riesgo**: Configuraciones de red variables entre entornos.  
  **Mitigacion**: Variables externas y script de actualizacion de IP ya existente.
- **Riesgo**: Deuda de documentacion de instalacion.  
  **Mitigacion**: Quickstart por plataforma y matriz de compatibilidad.

## Exit Criteria

- Clientes web, movil y CLI operan sobre los mismos endpoints.
- Evidencia de instalacion/ejecucion en al menos 2 SO para CLI y 2 entornos moviles.
- Validacion completa de RB1-RB6 y SC-001 a SC-007.
