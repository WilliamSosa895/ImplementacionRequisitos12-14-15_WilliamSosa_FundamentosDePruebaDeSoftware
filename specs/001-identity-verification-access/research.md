# Phase 0 Research: RF-15 Verificacion de identidad y gestion segura de acceso

## 1) Canal inicial de entrega de codigo
- Decision: Usar correo electronico como canal base para envio de codigo temporal en RF-15, reutilizando la infraestructura SMTP ya operativa.
- Rationale: Reduce complejidad incremental, acelera entrega y mantiene compatibilidad con flujo existente de recuperacion por correo.
- Alternatives considered: SMS como canal primario (descartado por dependencia externa y costos); doble canal simultaneo (descartado por complejidad de soporte inicial).

## 2) Formato del codigo temporal
- Decision: Codigo numerico de 6 digitos asociado a un desafio de verificacion por accion sensible.
- Rationale: Es comprensible para usuario, facil de introducir en web/movil/CLI y suficiente para un flujo de corta vigencia con limite de intentos.
- Alternatives considered: Codigo alfanumerico largo (descartado por menor usabilidad); link-only de aprobacion (descartado por menor control de intentos directos).

## 3) Vigencia y uso unico del codigo
- Decision: Vigencia de 15 minutos exactos e invalidacion inmediata tras validacion exitosa (single-use estricto).
- Rationale: Alinea el diseno de RF-15 con la constitucion vigente y mantiene consistencia con los quality gates obligatorios.
- Alternatives considered: 10 minutos (descartado por desalineacion constitucional); 5 minutos (riesgo de friccion alta para usuarios legitimos).

## 4) Limite de intentos fallidos
- Decision: Maximo 5 intentos fallidos consecutivos por desafio; al exceder, aplicar bloqueo temporal de 15 minutos para la misma solicitud sensible.
- Rationale: Define una politica de proteccion verificable y medible, reduciendo ambiguedad de "medida equivalente".
- Alternatives considered: bloqueo indefinido (alto impacto en usabilidad); exigir nuevo desafio inmediato sin bloqueo (menos robusto ante abuso automatizado).

## 4.1) Limitacion de velocidad para solicitud de desafios
- Decision: Limitar a maximo 5 solicitudes de desafio por hora por cuenta o por IP, aplicando la restriccion que se alcance primero.
- Rationale: Cumple principio de seguridad primero y reduce abuso por enumeracion o flooding sin romper el flujo legitimo.
- Alternatives considered: limite solo por cuenta (evadible por cuentas distribuidas); limite solo por IP (evadible por rotacion de red).

## 5) Modelo de consistencia para acciones sensibles
- Decision: Ejecutar validacion de codigo y autorizacion de accion sensible en secuencia atomica controlada por estado de desafio.
- Rationale: Evita estados parciales (accion ejecutada sin validacion) y reuso en condiciones concurrentes.
- Alternatives considered: Validacion y accion en operaciones separadas sin enlace transaccional (riesgo de inconsistencias).

## 6) Estrategia de auditoria
- Decision: Registrar eventos de ciclo completo: desafio solicitado, desafio validado/rechazado, accion autorizada/rechazada, con fecha/hora, IP, user agent, referencia de cuenta, tipo de operacion y resultado.
- Rationale: Garantiza integridad de campos obligatorios de auditoria y compatibilidad con criterios de cumplimiento constitucional.
- Alternatives considered: auditoria parcial solo en exito (descartado por brechas forenses); campos opcionales de cliente (descartado por trazabilidad incompleta).

## 8) Baseline OWASP para RF-15
- Decision: Adoptar como baseline OWASP ASVS y OWASP Top 10 para validaciones de entrada, neutralidad de errores y proteccion de credenciales en transito/reposo.
- Rationale: La constitucion exige referencia explicita y verificable de controles OWASP en seguridad de recuperacion/acceso sensible.
- Alternatives considered: baseline interno no estandarizado (descartado por menor auditabilidad y comparabilidad externa).

## 7) Consistencia multiplataforma
- Decision: Reutilizar un unico contrato REST para web, movil y CLI, estandarizando codigos de error y mensajes de estado.
- Rationale: Preserva replaceability/adaptability de RF-14 y reduce divergencia funcional entre clientes.
- Alternatives considered: Endpoints especificos por cliente (descartado por mayor deuda y riesgo de inconsistencias).

## Resultado de clarificaciones tecnicas
No quedan elementos marcados como NEEDS CLARIFICATION para el plan de RF-15.
