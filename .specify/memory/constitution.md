<!--
Sync Impact Report
- Version change: template-unversioned -> 1.0.0
- Modified principles:
	- Principle slot 1 -> I. Seguridad Primero
	- Principle slot 2 -> II. Confiabilidad Transaccional
	- Principle slot 3 -> III. Mantenibilidad por Capas
	- Principle slot 4 -> IV. Portabilidad Operativa
	- Principle slot 5 -> V. Auditabilidad Total
- Added sections:
	- Estándares Técnicos y de Seguridad
	- Flujo de Desarrollo y Quality Gates
- Removed sections:
	- Ninguna
- Templates requiring updates:
	- ✅ updated: .specify/templates/plan-template.md
	- ✅ updated: .specify/templates/spec-template.md
	- ✅ updated: .specify/templates/tasks-template.md
	- ⚠ pending: .specify/templates/commands/*.md (no existe en este workspace)
- Deferred TODOs:
	- Ninguno
-->

# Implementación de Restablecimiento Seguro de Contraseña Constitution

## Core Principles

### I. Seguridad Primero
Todas las capacidades del módulo de restablecimiento de contraseña MUST priorizar la
seguridad por diseño. Los tokens de restablecimiento MUST generarse con criptografía segura,
MUST expirar en 15 minutos, MUST ser de un solo uso y MUST invalidarse de forma atómica al
consumirse. Las contraseñas MUST almacenarse usando bcrypt con factor de costo vigente. Todas
las entradas MUST validarse de forma estricta en backend y frontend, y el sistema MUST aplicar
rate limiting de máximo 5 solicitudes de restablecimiento por hora por cuenta o por IP.
Se MUST seguir OWASP ASVS y OWASP Top 10 como baseline de seguridad aplicable.
Rationale: la superficie de ataque del flujo de recuperación es crítica y de alto impacto.

### II. Confiabilidad Transaccional
El proceso de restablecimiento MUST ser transaccional de extremo a extremo para evitar estados
parciales. La verificación y consumo de token MUST prevenir condiciones de carrera mediante
controles de concurrencia (p. ej., locking o actualización condicional atómica). El sistema
MUST manejar errores de manera determinística, con respuestas seguras y sin filtrar detalles
sensibles.
Rationale: la consistencia evita reutilización indebida de tokens y fallos intermitentes.

### III. Mantenibilidad por Capas
La solución MUST implementar arquitectura en capas con separación explícita en routes,
controllers, services y repositories. Cada capa MUST tener responsabilidades acotadas y
dependencias dirigidas hacia adentro (sin lógica de negocio en routes ni acceso directo a DB
desde controllers). El código MUST mantenerse modular para facilitar pruebas, evolución y
reemplazo de componentes.
Rationale: una estructura por capas reduce acoplamiento y acelera cambios seguros.

### IV. Portabilidad Operativa
La configuración del sistema MUST residir en variables de entorno sin secretos hardcodeados.
La base de datos PostgreSQL MUST gestionarse mediante migraciones versionadas y reproducibles.
La aplicación MUST ser compatible con Docker para ejecución consistente entre entornos.
Rationale: la portabilidad minimiza diferencias entre desarrollo, pruebas y producción.

### V. Auditabilidad Total
Todas las acciones del flujo de restablecimiento MUST registrarse en auditoría estructurada.
Cada evento de auditoría MUST incluir fecha/hora, dirección IP, user agent, identificador de
cuenta afectada y resultado (éxito o fracaso). Los logs de auditoría MUST ser inmutables a
nivel aplicativo y consultables para investigación de incidentes.
Rationale: sin trazabilidad verificable no es posible respuesta efectiva ante incidentes.

## Estándares Técnicos y de Seguridad

- Stack obligatorio: backend Node.js + Express, frontend React, base de datos PostgreSQL,
	servicio de correo SMTP.
- El envío de correos MUST usar plantillas seguras, sin exponer si una cuenta existe, y con
	mensajes neutrales para evitar user enumeration.
- Tokens y credenciales MUST protegerse en tránsito (TLS) y en reposo conforme a OWASP.
- Cualquier dependencia nueva MUST evaluarse por riesgo y mantenimiento antes de adoptarse.

## Flujo de Desarrollo y Quality Gates

- Todo cambio MUST incluir revisión de código enfocada en seguridad, concurrencia y manejo de
	errores.
- Antes de merge, MUST existir evidencia de pruebas para:
	- expiración de token a 15 minutos,
	- token de un solo uso,
	- rate limiting (5/h por cuenta o IP),
	- trazas de auditoría completas,
	- rutas de error críticas sin fuga de información.
- Todo cambio de esquema PostgreSQL MUST entregarse vía migraciones versionadas.
- Configuración de despliegue MUST ser reproducible en Docker.

## Governance

Esta constitución prevalece sobre prácticas locales del proyecto para el módulo de
restablecimiento de contraseña.

- Amendments: toda enmienda MUST documentar motivación, impacto, plan de migración y aprobación
	explícita en revisión técnica.
- Versionado de constitución (SemVer):
	- MAJOR: eliminación o redefinición incompatible de principios/gobernanza,
	- MINOR: adición de principios o expansión material de reglas,
	- PATCH: aclaraciones editoriales sin cambio normativo.
- Compliance review: toda especificación (`spec.md`), plan (`plan.md`) y tareas (`tasks.md`)
	MUST incluir verificación explícita de cumplimiento constitucional.
- En caso de conflicto con documentación auxiliar, esta constitución MUST considerarse fuente
	de verdad.

**Version**: 1.0.0 | **Ratified**: 2026-03-03 | **Last Amended**: 2026-03-03
