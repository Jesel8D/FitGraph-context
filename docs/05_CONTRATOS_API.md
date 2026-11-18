# Contratos API — etapa 2B

Implementados y probados en entorno aislado según [resultados 2B](14_RESULTADOS_BACKEND_2B.md). API local sin autenticación, limitada a demostración. JSON, UUID minúsculos, fecha ISO con zona. `Idempotency-Key` es obligatoria para POST de sesión y PUT de bitácora. Errores: `{ "error": {"codigo":"...", "mensaje":"..."}, "operacion_id":"...", "sesion_id":"..." }` cuando la operación se registró; `operacion_id` puede faltar si no se creó operación. No se incluyen trazas ni credenciales.

| Método / ruta | Función y resultado |
|---|---|
| GET `/health` | 200 o 503 con `motores.postgresql`, `mongodb`, `neo4j` en `disponible` / `no_disponible`. |
| GET/POST `/usuarios`; GET/PUT `/usuarios/{id}` | Listar, crear, consultar y actualizar alias. POST recibe `{alias,id_usuario_grafo?}`; PUT recibe alias y el mapeo existente (o null); el mapeo no se cambia por esta ruta. |
| GET `/ejercicios`; GET `/ejercicios/{id}` | Lista catálogo o retorna ejercicio y relaciones del grafo. |
| GET `/rutinas`; GET `/rutinas/{id}` | Lista con `{rutina,propietario_id}` o retorna rutina y sesiones/ejercicios planificados. `propietario_id` es el ID del usuario Neo4j, o null; añadido de forma compatible en 2C. |
| GET/POST `/sesiones-realizadas` | Listar o crear. POST recibe `{usuario_id,sesion_planificada_grafo_id?,realizada_en,bitacora}`. Devuelve 201 solo tras confirmar SQL y Mongo. |
| GET `/sesiones-realizadas/{id}` | Vista con `sesion`, `bitacora`, `planificacion`, `conocimiento` y `advertencias`; combina las tres fuentes cuando hay planificación y bitácora. |
| GET `/sesiones-realizadas/{id}/bitacora` | Bitácora vinculada a una sesión SQL existente. |
| PUT `/sesiones-realizadas/{id}/bitacora` | `{version,bitacora}`; requiere sesión completada y versión actual. Conflicto de versión 409; éxito 200 con versión incrementada. |
| GET `/operaciones`; GET `/operaciones/{id}` | Lista pendientes/errores o consulta estado, intentos y código, sin exponer payload. |
| POST `/operaciones/{id}/reintentar` | Procesa pendiente o devuelve resultado completado; operación terminal `error` devuelve 409 y requiere intervención. |
| GET `/conciliacion` | Diagnóstico de documentos sin SQL, sesiones completadas sin documento, sesiones pendientes sin operación y operaciones pendientes/errores; limitado a 1000 documentos y 100 sesiones, no modifica datos. |

La bitácora contiene `ejercicios` (1–100), cada uno con `id_ejercicio_grafo` y `series` (1–100): `{numero,repeticiones,carga_kg,rir}`. Números de serie y repeticiones son enteros positivos; carga ≥ 0; RIR entre 0 y 10. `observaciones` opcional hasta 2000 caracteres. Los identificadores de ejercicios deben existir en Neo4j; una planificación debe pertenecer al usuario mapeado, pero no se exige que todo ejercicio ejecutado figure en ella. Usuario o recurso inexistente: 404; entrada inválida: 400; conflicto o clave reutilizada con otro contenido: 409; motor caído u operación incierta: 503. Ante 503 con identificador, consultar el estado y reutilizar la misma clave.

Se reconocen dos situaciones de error: `OPERACION_INCOMPLETA` cuando el fallo documental quedó registrado y `OPERACION_INCIERTA` cuando falló la confirmación SQL después de registrar la operación; ambos evitan reportar éxito y proporcionan ID de seguimiento. Las relecturas pueden devolver la versión actual tras una edición posterior.

## Propuesta original de la etapa anterior

JSON sobre HTTP; los nombres y códigos se ajustarán durante diseño. IDs internos UUID; IDs de grafo son cadenas legado. Éxito de creación coordinada solo si ambas persistencias están confirmadas. Error propuesto: `{ "error": { "codigo": "...", "mensaje": "..." }, "operacion_id": "..." }`, este último solo si existe una operación durable.

| Método y ruta | Entrada | Salida propuesta | Errores relevantes |
|---|---|---|---|
| GET /health | Ninguna | Estado individual de PostgreSQL, MongoDB y Neo4j y estado general; 200 si todos disponibles, 503 si alguno falla. | 503 con detalle por motor, sin secretos. |
| POST /usuarios | Alias y datos mínimos de usuario de demostración | 201 con `id`, alias y estado. | 400 validación, 409 duplicado, 503 SQL. |
| GET /usuarios/{id} | UUID | 200 con usuario. | 400 ID inválido, 404, 503. |
| GET /rutinas | Filtros opcionales validados | 200 con arreglo de rutinas e IDs de Neo4j. | 400 filtros, 503 grafo. |
| GET /rutinas/{id} | ID legado de rutina | 200 con sesiones planificadas y ejercicios. | 404, 503 grafo. |
| GET /ejercicios/{id} | ID de grafo | 200 con ejercicio y relaciones disponibles. | 404, 503 grafo. |
| POST /sesiones-realizadas | `Idempotency-Key`; `usuario_id`, `sesion_planificada_grafo_id` opcional, fecha y bitácora con ejercicios/series | 201 con `id`, estado `completada` y bitácora solo tras confirmación; repetición equivalente devuelve el mismo resultado. | 400 validación, 404 usuario/referencia, 409 clave reutilizada con otra solicitud, 503 fallo parcial o servicio; si se creó operación incluir ID y estado pendiente. |
| GET /sesiones-realizadas/{id} | UUID | 200 con sesión, usuario, bitácora y referencia planificada; explicitar estado y faltantes. | 404 sesión, 503 motor requerido; no ocultar estado pendiente. |
| PUT /sesiones-realizadas/{id}/bitacora | Documento y versión de concurrencia propuestos | 200 con detalle actualizado y versión. | 400, 404, 409 conflicto de versión, 503; coordinación de edición pendiente. |
| GET /operaciones/{id} | Identificador de operación | 200 con estado pendiente/completada/error y próximos pasos seguros. | 404, 503 SQL. |

Validar tipos, rangos, fecha, pertenencia y autorización acorde con el alcance; definir versión, paginación, semántica de idempotencia y límites antes de implementación. No se debe devolver información sensible ni trazas internas.
