# Feature Specification: Registro de usuario en pantalla de recuperación de contraseña

**Feature Branch**: `001-user-registration-option`  
**Created**: 2026-03-03  
**Status**: Draft  
**Input**: User description: "Agregar opción de registro de usuario en la misma pantalla de recuperación de contraseña"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Visualizar y acceder al registro desde recuperación (Priority: P1)

Como visitante sin cuenta, quiero ver una opción de registro en la pantalla de recuperación para poder crear una cuenta desde el mismo punto de entrada.

**Why this priority**: Habilita adopción del sistema para usuarios nuevos y evita bloqueo por falta de cuenta.

**Independent Test**: Puede probarse validando que debajo del formulario de recuperación aparece "¿No tienes cuenta?" y el botón "Registrar usuario", y que al presionarlo se muestra el formulario de registro.

**Acceptance Scenarios**:

1. **Given** la pantalla principal de recuperación, **When** se renderiza el formulario de restablecimiento, **Then** se muestra debajo la opción "¿No tienes cuenta?" y el botón "Registrar usuario".
2. **Given** la pantalla principal de recuperación, **When** el usuario presiona "Registrar usuario", **Then** se muestra el formulario de registro con campos email, password y confirmPassword.

---

### User Story 2 - Registrar usuario con validación de datos (Priority: P1)

Como usuario nuevo, quiero registrar mi cuenta con correo y contraseña para poder usar el sistema y luego recuperar contraseña cuando sea necesario.

**Why this priority**: Entrega el valor central del cambio: permitir alta de usuarios desde la misma experiencia principal.

**Independent Test**: Puede probarse enviando datos válidos e inválidos al registro para verificar validaciones de entrada, política de contraseña y confirmación de alta exitosa.

**Acceptance Scenarios**:

1. **Given** un usuario completa email, password y confirmPassword válidos, **When** envía el formulario, **Then** el sistema valida datos y confirma registro exitoso.
2. **Given** un usuario envía email inválido, password inválido o confirmPassword no coincidente, **When** intenta registrarse, **Then** el sistema rechaza la solicitud con mensaje de validación.

---

### User Story 3 - Garantizar seguridad y unicidad del registro (Priority: P2)

Como organización, necesito que el registro mantenga seguridad y consistencia para evitar cuentas duplicadas y proteger credenciales.

**Why this priority**: Reduce riesgos de seguridad y asegura calidad de datos para uso posterior del módulo de recuperación.

**Independent Test**: Puede probarse intentando registrar correos repetidos y verificando que la contraseña se almacena de forma segura y no en texto plano.

**Acceptance Scenarios**:

1. **Given** un correo ya registrado, **When** se envía una nueva solicitud de registro con ese correo, **Then** el sistema rechaza el registro por unicidad.
2. **Given** un registro exitoso, **When** la cuenta se persiste, **Then** la contraseña se almacena con hash seguro y el usuario queda activo para usar recuperación de contraseña.

---

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- Email vacío, con formato inválido o mayor a 255 caracteres.
- Password menor a 12 caracteres o sin complejidad requerida.
- confirmPassword diferente de password.
- Intento de registro con email ya existente.
- Reintento inmediato de registro tras error de validación.
- Usuario registrado y activo debe poder usar luego recuperación de contraseña sin pasos adicionales.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: El sistema MUST mantener en la pantalla principal el formulario de recuperación de contraseña por correo.
- **FR-002**: El sistema MUST mostrar debajo del formulario de recuperación el texto "¿No tienes cuenta?" y el botón "Registrar usuario".
- **FR-003**: El sistema MUST mostrar un formulario de registro al presionar "Registrar usuario".
- **FR-004**: El formulario de registro MUST incluir exactamente los campos: email, password y confirmPassword.
- **FR-005**: El sistema MUST validar el campo email con formato válido y longitud máxima de 255 caracteres.
- **FR-006**: El sistema MUST validar password con política: mínimo 12 caracteres, al menos una mayúscula, una minúscula, un número y un símbolo.
- **FR-007**: El sistema MUST validar que confirmPassword coincida exactamente con password.
- **FR-008**: El sistema MUST aplicar validaciones fuertes de entrada en backend para todos los campos de registro.
- **FR-009**: El sistema MUST verificar unicidad del email antes de crear el usuario.
- **FR-010**: El sistema MUST impedir el registro si el email ya existe.
- **FR-011**: El sistema MUST crear un nuevo usuario activo cuando las validaciones sean correctas y el email no exista.
- **FR-012**: El sistema MUST almacenar la contraseña de registro con hash seguro (bcrypt) y nunca en texto plano.
- **FR-013**: El sistema MUST confirmar al usuario cuando el registro se complete exitosamente.
- **FR-014**: El sistema MUST mantener compatibilidad funcional con el flujo existente de recuperación de contraseña.

### Key Entities *(include if feature involves data)*

- **Usuario**: Cuenta del sistema con identificador, email único, hash de contraseña, fecha de creación y estado activo.
- **Solicitud de Registro**: Entrada de alta compuesta por email, password y confirmPassword sujeta a reglas de validación.
- **Pantalla Principal de Acceso**: Vista que integra el formulario de recuperación y la opción/formulario de registro.

### Assumptions & Dependencies

- El sistema reutiliza la tabla `users` para registrar nuevas cuentas.
- La cuenta se crea en estado activo por defecto para habilitar uso inmediato del sistema.
- El flujo de recuperación existente permanece disponible sin cambios de comportamiento en sus reglas actuales.
- Los mensajes de validación del registro deben ser claros para usuario final y no exponer detalles sensibles de seguridad.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: 100% de las vistas de recuperación muestran la opción de registro debajo del formulario principal.
- **SC-002**: Al menos 95% de usuarios nuevos completan el registro en un solo intento con datos válidos.
- **SC-003**: 100% de intentos con email duplicado son rechazados por regla de unicidad.
- **SC-004**: 100% de contraseñas registradas cumplen política o son rechazadas por validación.
- **SC-005**: 100% de registros exitosos persisten contraseña como hash seguro y nunca en texto plano.
