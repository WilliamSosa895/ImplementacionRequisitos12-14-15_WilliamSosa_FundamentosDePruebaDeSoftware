# Quickstart: RF-15 Verificacion de identidad y gestion segura de acceso

## Prerrequisitos
- Docker Desktop activo
- Servicios base RF-12/RF-14 operativos (backend, frontend, postgres, mailhog)
- Variables de entorno configuradas en `.env`

## Ejecucion rapida
1. Levantar stack:
   - `docker compose up -d postgres mailhog backend frontend`
2. Verificar salud:
   - `GET http://localhost:3000/health`
3. Verificar frontend:
   - `http://localhost:5273`

## Flujo RF-15 de referencia
1. Iniciar accion sensible (ejemplo: cambio de contrasena).
2. Solicitar desafio de verificacion:
   - `POST /auth/identity-verification/challenges`
3. Consultar codigo en canal de pruebas (MailHog en local) o medio registrado.
4. Validar codigo:
   - `POST /auth/identity-verification/validate`
5. Confirmar resultado:
   - Accion autorizada solo con identidad validada
   - Accion rechazada ante codigo invalido/expirado/reutilizado/exceso de intentos

## Escenarios minimos de validacion
- Exito con codigo vigente y correcto.
- Rechazo por codigo incorrecto.
- Rechazo por codigo expirado.
- Rechazo por reutilizacion de codigo ya consumido.
- Bloqueo temporal de 15 minutos aplicado tras 5 intentos fallidos consecutivos.
- Rechazo por limitacion de velocidad al exceder 5 solicitudes por hora por cuenta o por IP.
- Registro de auditoria completo en todos los casos (exito y error) con fecha/hora, cuenta, IP, user agent y resultado.

## Verificacion multiplataforma
- Web: flujo equivalente con mensajes claros de estado.
- Movil: consumo del mismo contrato y codigos de error.
- CLI: salida JSON consistente para exito/error.

## Criterio de salida
El requerimiento RF-15 se considera listo cuando:
- toda accion sensible exige verificacion previa,
- el codigo cumple vigencia exacta de 15 minutos, single-use y limite de intentos,
- la limitacion de velocidad de 5 solicitudes por hora por cuenta o por IP se aplica de forma consistente,
- los resultados son consistentes en web/movil/CLI,
- y los eventos quedan auditados de forma trazable con todos los campos obligatorios.

## Evidencia de validacion ejecutada

- T061: suites ejecutadas en backend, frontend, mobile, CLI y shared con estado PASS.
- T062: verificacion de criterios ISO 25010 respaldada por reportes de fiabilidad, seguridad, usabilidad y auditoria en docs.
- T065: escenario integral de fallos temporales, limitacion y rollover validado en pruebas de retry, rate limit y lock window.
- T068: cumplimiento conjunto de performance p95 y SC-005 respaldado por pruebas de performance y metrica de primer intento.
