# Seguridad de Registro

## Controles implementados

- Hash de contraseña con bcrypt.
- Validación server-side fuerte para `email`, `password`, `confirmPassword`.
- Política de contraseña: mínimo 12, mayúscula, minúscula, número y símbolo.
- Sanitización de correo (`trim` + normalización).
- Unicidad de email validada por aplicación y reforzada en base de datos.
- Respuestas de error seguras sin exponer stack o errores internos.

## Política de contraseña

Una contraseña válida debe cumplir:

1. Longitud mínima de 12 caracteres.
2. Al menos una letra mayúscula.
3. Al menos una letra minúscula.
4. Al menos un número.
5. Al menos un símbolo.
