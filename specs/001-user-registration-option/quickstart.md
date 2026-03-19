# Quickstart: Registro en pantalla de recuperación

## Objetivo
Agregar y validar el registro de usuario en la misma pantalla de recuperación de contraseña.

## Flujo funcional esperado
1. Abrir pantalla principal de recuperación.
2. Verificar bloque inferior:
   - Texto: "¿No tienes cuenta?"
   - Botón: "Registrar usuario"
3. Presionar botón y mostrar formulario con `email`, `password`, `confirmPassword`.
4. Enviar datos válidos y verificar confirmación de registro.
5. Repetir con email existente y verificar rechazo por unicidad.
6. Repetir con password inválido y confirmar rechazo por política.

## Verificación de backend
- Endpoint disponible: `POST /api/auth/register`
- Validación fuerte de entrada activa.
- Password almacenada como hash bcrypt.
- Email único en tabla `users`.

## Casos mínimos de prueba
- Registro exitoso con datos válidos.
- Error por email duplicado.
- Error por email inválido.
- Error por password sin complejidad.
- Error por confirmPassword no coincidente.

## Criterio de salida
La funcionalidad se considera lista cuando el formulario de registro convive con recuperación y el endpoint de registro cumple validación, unicidad y hashing seguro.

## Estado de verificación
- Convivencia validada: la pantalla principal muestra sección de recuperación y sección de registro.
- Endpoint `POST /api/auth/register` validado con pruebas de éxito, duplicado y contraseña inválida.
