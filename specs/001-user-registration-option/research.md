# Phase 0 Research: Registro en pantalla de recuperación

## 1) UX integrada en pantalla principal
- Decision: Mantener el formulario de recuperación como bloque principal y agregar debajo una sección de registro con botón "Registrar usuario" que despliega un formulario simple.
- Rationale: Reduce fricción para usuarios nuevos y preserva el flujo de recuperación existente sin romper navegación.
- Alternatives considered: Pantalla de registro separada (más navegación y menor descubribilidad); modal de registro (más complejidad de estado y accesibilidad).

## 2) Endpoint de registro
- Decision: Exponer `POST /api/auth/register` para creación de usuario desde frontend.
- Rationale: Contrato claro y específico para alta de usuario, alineado al requerimiento solicitado.
- Alternatives considered: Reutilizar endpoint genérico de usuarios (acopla dominios); registro vía query params (riesgo y mala práctica).

## 3) Validación de entrada y sanitización
- Decision: Validar con `express-validator` en backend: email válido + longitud máxima 255, password con política de complejidad, confirmPassword igual a password; sanitizar email con trim/normalize.
- Rationale: La validación del servidor es fuente de verdad y cumple validaciones fuertes de entrada.
- Alternatives considered: Validación solo cliente (bypass trivial); validaciones parciales sin sanitización.

## 4) Unicidad de email
- Decision: Verificar existencia previa y reforzar con restricción única en `users.email`.
- Rationale: Previene condiciones de carrera y garantiza consistencia de datos.
- Alternatives considered: Verificación solo en aplicación sin índice único (riesgo de duplicados concurrentes).

## 5) Hash de contraseña
- Decision: Hashear password con `bcrypt` antes de persistir; nunca almacenar password en claro.
- Rationale: Cumple estándar de seguridad y requerimiento funcional explícito.
- Alternatives considered: Hash rápido no adaptativo (riesgo alto); cifrado reversible (inadecuado para credenciales).

## 6) Manejo seguro de errores
- Decision: Responder errores de validación con códigos controlados y mensajes seguros; evitar fugas de internals.
- Rationale: Reduce exposición de superficie y mantiene experiencia consistente.
- Alternatives considered: Exponer errores crudos de DB/stack (riesgo de información sensible).

## 7) Estrategia de pruebas
- Decision: Incluir pruebas unitarias para validadores y policy, integración para endpoint de registro y seguridad para duplicado/email inválido/password débil.
- Rationale: Cubre lógica y comportamiento end-to-end del alta de usuario.
- Alternatives considered: Solo pruebas manuales (baja repetibilidad); solo pruebas unitarias (sin verificación de contrato HTTP).

## Resultado
No quedan NEEDS CLARIFICATION en contexto técnico para esta planificación.
