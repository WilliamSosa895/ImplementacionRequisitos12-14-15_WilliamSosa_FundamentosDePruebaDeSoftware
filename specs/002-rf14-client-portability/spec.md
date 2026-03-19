# Feature Specification: RF-14 Cliente multiplataforma para gestion de cuenta y recuperacion de contrasena

**Feature Branch**: `002-rf14-client-portability`  
**Created**: 2026-03-10  
**Status**: Draft  
**Input**: User description: "RF-14 Cliente multiplataforma para gestion de cuenta y recuperacion de contrasena"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Recuperacion desde navegador web (Priority: P1)

Como usuario registrado, quiero solicitar y completar el restablecimiento de contrasena desde navegador web para recuperar acceso de forma inmediata.

**Why this priority**: Ya existe frontend web y entrega valor inmediato con menor costo incremental.

**Independent Test**: Desde navegador, ejecutar `POST /auth/password-reset/request` y `POST /auth/password-reset/confirm` mediante el cliente web y verificar respuesta JSON estandar, cambio de contrasena, invalidacion de sesiones y auditoria.

**Acceptance Scenarios**:

1. **Given** un usuario abre el cliente web, **When** solicita recuperar su contrasena, **Then** el cliente consume la API REST y muestra estado de operacion en JSON transformado a mensaje UI.
2. **Given** un token valido y una contrasena valida, **When** confirma el restablecimiento, **Then** el sistema actualiza credencial, invalida sesiones y registra auditoria.

---

### User Story 2 - Recuperacion desde aplicacion movil (Priority: P1)

Como usuario registrado, quiero recuperar mi contrasena desde aplicacion movil para usar el sistema desde un dispositivo portable sin cambiar logica del backend.

**Why this priority**: Introduce adaptabilidad real de plataforma cliente (ISO 25010) y reutiliza la API existente.

**Independent Test**: En app movil, ejecutar los mismos endpoints de RF-12 con mismo contrato JSON y verificar resultado funcional equivalente al web.

**Acceptance Scenarios**:

1. **Given** un usuario abre la app movil, **When** solicita restablecimiento, **Then** la app consume `POST /auth/password-reset/request` sin endpoint alterno.
2. **Given** un token valido, **When** confirma nueva contrasena en app movil, **Then** la API responde JSON estandar y el cliente presenta el resultado al usuario.

---

### User Story 3 - Recuperacion desde cliente CLI administrativo (Priority: P2)

Como personal de soporte autorizado, quiero operar el flujo de recuperacion mediante CLI para ejecutar pruebas operativas y soporte en entornos sin interfaz grafica.

**Why this priority**: Aporta reemplazabilidad y operacion en escenarios de soporte/automatizacion.

**Independent Test**: Ejecutar comandos CLI para solicitar y confirmar recuperacion contra el mismo backend y verificar codigos de salida, salida JSON y resultados en auditoria.

**Acceptance Scenarios**:

1. **Given** un operador ejecuta CLI con correo valido, **When** invoca comando de solicitud, **Then** el CLI llama `POST /auth/password-reset/request` y muestra salida estandar JSON.
2. **Given** token y nueva contrasena validos, **When** invoca confirmacion via CLI, **Then** el backend procesa RF-12 y el CLI reporta exito con codigo de salida 0.

---

### Edge Cases

- Cambio de URL base entre redes (casa/escuela) sin recompilar codigo cliente.
- Backend temporalmente no disponible en una plataforma cliente.
- Error de validacion de entrada consistente entre web, movil y CLI.
- Respuesta `RATE_LIMITED` presentada de forma equivalente en los 3 clientes.
- Diferencias de sistema operativo (Windows/Linux/macOS) para CLI y dependencias de instalacion.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST exponer operaciones de cuenta y recuperacion mediante API REST estandar.
- **FR-002**: El cliente web MUST consumir los endpoints de RF-12 sin rutas especiales por plataforma.
- **FR-003**: El cliente movil MUST consumir los mismos endpoints y payloads definidos para web.
- **FR-004**: El cliente CLI MUST consumir los mismos endpoints y payloads definidos para web.
- **FR-005**: El backend MUST mantener logica central unica, sin forks por tipo de cliente.
- **FR-006**: Todas las respuestas MUST estar en JSON estandar (`status`, `message`, `code` cuando aplique).
- **FR-007**: Los clientes MUST permitir configuracion externa de URL base y puerto (sin hardcode operativo).
- **FR-008**: El proceso funcional ejecutado por cualquier cliente MUST cumplir RF-12 (token, politica de contrasena, invalidacion de sesiones, auditoria).
- **FR-009**: El cliente CLI MUST entregar codigos de salida deterministas (`0` exito, `!=0` error).
- **FR-010**: El sistema MUST documentar instalacion y ejecucion por plataforma cliente.
- **FR-011**: El backend MUST desplegarse en local y contenedor sin cambios de logica.
- **FR-012**: El flujo MUST ser verificable en al menos dos sistemas operativos distintos para clientes no web.

### Portability Rules (Business Rules)

- **RB1**: El backend debe proporcionar una API REST estandar para operaciones de cuenta.
- **RB2**: Los clientes deben consumir los mismos endpoints independientemente de la plataforma.
- **RB3**: Las respuestas del sistema deben estar en formato JSON estandar.
- **RB4**: Los clientes deben poder ejecutarse en al menos dos sistemas operativos diferentes.
- **RB5**: Las configuraciones de entorno deben estar fuera del codigo cliente.
- **RB6**: El backend debe desplegarse en entornos distintos (local, contenedor, nube) sin alterar logica.

### Key Entities

- **Cliente Web**: Interfaz navegador que consume API REST para cuenta y recuperacion.
- **Cliente Movil**: App movil que consume API REST comun.
- **Cliente CLI**: Herramienta de linea de comandos para operaciones administrativas de cuenta.
- **Configuracion de Entorno de Cliente**: URL base, puertos y opciones de red por plataforma.
- **Operacion de Recuperacion**: Flujo RF-12 ejecutado desde cualquier cliente.

### Assumptions & Dependencies

- RF-12 permanece vigente y estable como logica central de recuperacion.
- La API REST actual se mantiene retrocompatible durante RF-14.
- Existen permisos organizacionales para distribuir cliente movil y CLI.
- La validacion de seguridad del backend sigue gobernada por la constitucion vigente.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% de los casos de recuperacion en web, movil y CLI usan los mismos endpoints y contrato JSON.
- **SC-002**: 100% de respuestas de error y exito verificadas en los 3 clientes mantienen formato JSON estandar.
- **SC-003**: Instalacion del cliente CLI validada en al menos 2 SO (Windows y Linux o macOS).
- **SC-004**: Ejecucion del cliente movil validada en al menos 2 entornos de SO movil (Android/iOS o equivalentes de prueba).
- **SC-005**: 100% de configuraciones de URL/puerto de clientes se resuelven por variables/archivo externo, sin editar codigo fuente.
- **SC-006**: Backend desplegado y validado funcionalmente en local y Docker sin cambios de logica.
- **SC-007**: 100% de operaciones exitosas de recuperacion desde cualquier cliente invalidan sesiones activas y registran auditoria.
