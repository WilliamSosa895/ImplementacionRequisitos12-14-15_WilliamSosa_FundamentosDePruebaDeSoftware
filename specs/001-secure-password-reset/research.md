# Phase 0 Research: RF-12 Restablecimiento seguro de contraseña

## 1) Generación y almacenamiento de token
- Decision: Generar token con `crypto.randomBytes(32)` en backend, codificarlo en base64url para el enlace, almacenar únicamente `SHA-256(token)` en base de datos, con expiración de 15 minutos y estado de un solo uso.
- Rationale: Alinea el flujo con OWASP para tokens impredecibles, de corta vida y no reutilizables; guardar hash reduce impacto ante fuga de base de datos.
- Alternatives considered: JWT para reset (descartado por revocación y single-use más complejos); guardar token en claro (descartado por riesgo); longitud menor de token (menos margen de seguridad).

## 2) Consumo de token sin condiciones de carrera
- Decision: Validar y consumir token dentro de una transacción PostgreSQL con operación atómica condicional (`used_at IS NULL AND expires_at > now()`), devolviendo fila solo en consumo exitoso.
- Rationale: Evita doble consumo por concurrencia y garantiza token de un solo uso bajo carga concurrente.
- Alternatives considered: Validar y luego actualizar en pasos separados (riesgo de carrera); usar solo bloqueo en caché (complejidad adicional y no reemplaza integridad en DB).

## 3) Rate limiting
- Decision: Aplicar límite de 5 solicitudes de restablecimiento por hora por cuenta o IP en endpoint de solicitud; conservar respuestas uniformes para no revelar existencia de cuentas.
- Rationale: Cumple requisito funcional y reduce abuso, brute force y enumeración.
- Alternatives considered: Limitar solo por IP (insuficiente contra ataques distribuidos); bloqueo duro de cuenta (riesgo de denegación de servicio).

## 4) Validación de contraseñas y entradas
- Decision: Validar entradas con `express-validator` en endpoints del flujo; política de contraseña obligatoria (mínimo 12, mayúscula, minúscula, número, símbolo); hash final de contraseña con `bcrypt`.
- Rationale: Cumple requisitos de seguridad y evita bypass del cliente, manteniendo validación en servidor como fuente de verdad.
- Alternatives considered: Validación solo en frontend (insuficiente); reglas menos estrictas (no cumplen requerimiento); algoritmo hash no adaptativo (riesgo superior).

## 5) Auditoría de seguridad
- Decision: Registrar eventos de flujo con campos: timestamp, IP, user agent, account reference, resultado y tipo de evento (`reset_requested`, `token_invalid`, `token_expired`, `token_reused`, `password_reset_success`, `rate_limited`).
- Rationale: Proporciona trazabilidad forense y evidencia de cumplimiento de auditoría.
- Alternatives considered: Solo logs de error (cobertura incompleta); logs con datos sensibles en claro (riesgo de privacidad y seguridad).

## 6) Límites transaccionales del proceso
- Decision: En la confirmación del reset, ejecutar en una sola transacción: consumo atómico de token, actualización de contraseña, invalidación de sesiones activas, invalidación de tokens restantes del usuario e inserción de auditoría.
- Rationale: Evita estados parciales y fortalece consistencia del proceso de seguridad.
- Alternatives considered: Múltiples transacciones independientes (riesgo de inconsistencias ante fallos intermedios).

## 7) Estrategia de pruebas requeridas
- Decision: Definir pruebas de integración para expiración de token, token inválido, reutilización de token, política de contraseña y límite de solicitudes; agregar prueba concurrente de consumo único.
- Rationale: Los requisitos críticos dependen de interacción API + DB + tiempo + concurrencia, no solo de lógica unitaria.
- Alternatives considered: Solo pruebas unitarias (no detectan condiciones de carrera); solo E2E UI (menor precisión en lógica de seguridad backend).

## Resultado de clarificaciones técnicas
No quedan elementos marcados como NEEDS CLARIFICATION en contexto técnico para esta planificación.
