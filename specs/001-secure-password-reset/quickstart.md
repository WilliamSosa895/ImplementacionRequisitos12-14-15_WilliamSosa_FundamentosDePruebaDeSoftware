# Quickstart: RF-12 Restablecimiento seguro de contraseña

## Prerrequisitos
- Node.js 20+
- PostgreSQL 15+
- Variables de entorno configuradas (`DATABASE_URL`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `BCRYPT_COST`, `APP_BASE_URL`)

## Ejecución con contenedores (recomendado)
1. Desde la raíz del proyecto ejecutar:
	- `docker compose up --build -d`
2. Verificar servicios:
	- Frontend: `http://localhost:5173`
	- Backend: `http://localhost:3000/health`
	- MailHog (SMTP UI): `http://localhost:8025`
	- PostgreSQL (host): `localhost:5433`
3. Detener contenedores:
	- `docker compose down`

### Reinicio limpio de base de datos
- Si necesitas recrear esquema y datos iniciales de migraciones:
  - `docker compose down -v`
  - `docker compose up --build -d`
- Nota: las migraciones SQL en `backend/migrations/` se ejecutan automáticamente al inicializar un volumen nuevo de PostgreSQL.

## Flujo rápido funcional
1. Iniciar backend y frontend.
2. Abrir formulario "¿Olvidaste tu contraseña?" en frontend.
3. Enviar correo de prueba válido y verificar respuesta genérica.
4. Consultar buzón SMTP de pruebas y abrir enlace `/reset?token=<token>`.
5. Enviar nueva contraseña + confirmación cumpliendo política.
6. Verificar confirmación de éxito, token marcado usado y sesiones invalidadas.
7. Verificar evento en `audit_log`.

## Escenarios de seguridad obligatorios
- Token expirado (>15 min) debe fallar.
- Token inválido debe fallar.
- Reutilización de token debe fallar.
- Contraseña fuera de política debe fallar.
- Sexta solicitud en ventana de 1 hora por cuenta o IP debe fallar.

## Verificación de base de datos
- `password_reset_tokens`: token consumido (`used_at` no nulo), sin token en claro.
- `users`: contraseña actualizada con hash bcrypt.
- `sessions`: sesiones activas del usuario invalidadas.
- `audit_log`: registros con timestamp, IP, user agent y resultado.

## Criterio de salida
El módulo se considera listo cuando todos los escenarios de seguridad pasan y se cumple trazabilidad de auditoría completa.
