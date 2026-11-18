# Propiedad, identidad y consistencia — FitGraph 3.0

Etapa 2B: el backend implementa coordinación, reintentos limitados, recuperación al iniciar y diagnóstico de inconsistencias; [resultados](14_RESULTADOS_BACKEND_2B.md). La estrategia no constituye transacción distribuida, y los errores terminales y huérfanos requieren intervención.

| Dato | Fuente de verdad propuesta | Referencias y reglas |
|---|---|---|
| Usuario de la aplicación y estado | PostgreSQL | Neo4j puede conservar Usuario legado para relaciones planificadas. No se sincroniza automáticamente. |
| Rutina, sesión planificada, objetivos, ejercicios, músculo y equipo | Neo4j | SQL puede guardar referencias externas sin copiar contenido; no hay FK entre motores. |
| Sesión realizada, fecha, usuario y estado de coordinación | PostgreSQL | PK y FK a usuario; referencia opcional al ID de sesión planificada en grafo. |
| Series, repeticiones, carga, RIR y observaciones de ejecución | MongoDB | Documento único por `sesion_id`, índice único implementado; referencia al ID SQL, sin FK distribuida. RPE no forma parte del esquema actual. |
| Clave de operación, estado y trabajo pendiente | PostgreSQL | Registro durable para detectar duplicados y recuperar/reconciliar escrituras. |

## Identidad

UUID generados por la API para nuevos usuarios y sesiones realizadas; cadena UUID minúscula en Mongo y SQL UUID. Los IDs históricos `U001`, `R001`, `S001` se conservan en el grafo y son identificadores de usuario, rutina y sesión **planificada**, respectivamente. No renombrar ni asumir equivalencia con un UUID. SQL incorpora `usuarios.id_usuario_grafo` opcional y único como correspondencia uno a uno, y `sesiones_realizadas.id_sesion_planificada_grafo` opcional. No se añade ID de rutina hasta que una operación lo requiera. La API valida existencia y propiedad en el grafo al registrar; U001/S001 son datos ficticios, no identidades reales.

## Actualizaciones y eliminaciones

El alias del usuario se actualiza en SQL; las referencias de planificación permanecen en Neo4j. Cambios en series se aplican a Mongo con filtro de versión y aumento de versión, coordinados mediante una operación SQL. La política propuesta para eliminación ordinaria es desactivar el usuario o anular la sesión y conservar la bitácora; la API de esta etapa no expone bajas. El borrado físico Mongo no se usa. SQL impide borrar usuarios con sesiones y sesiones con operaciones; no puede impedir huérfanos entre motores. No hay cascadas intermotor ni política de retención definitiva.

Los estados SQL permitidos de sesión son `pendiente`, `completada`, `error`, `anulada`; las operaciones son `pendiente`, `completada`, `error`. El esquema limita valores; el servicio bloquea filas y realiza transiciones para creación y edición. `pendiente` significa resultado no confirmado; `error` terminal requiere intervención; `completada` se establece tras verificar o escribir el documento; `anulada` es una baja lógica no expuesta por esta API. Una semilla manual queda pendiente incluso si ambos documentos se cargan.

## Protocolo de escritura SQL/Mongo

1. Validar la solicitud y asignar una clave idempotente del cliente. En una transacción SQL crear sesión `pendiente` y una operación durable con clave única, hash de solicitud y payload mínimo necesario para reproducir la escritura; proteger sus datos conforme al entorno. Una repetición con misma clave y distinto contenido devuelve conflicto.
2. Crear o verificar el documento Mongo con `sesion_id` único. Reintento del mismo contenido no debe duplicarlo; contenido distinto es conflicto. Si Mongo falla o su resultado es incierto, la operación permanece pendiente y se devuelve error/reintento con ID de seguimiento, no éxito completo.
3. Confirmar en SQL `completada` solo cuando se haya verificado el documento correcto. Si Mongo se escribió y falla la actualización SQL, conservar la operación pendiente y reconciliar comparando ID y contenido, sin duplicar. Si SQL no pudo crear operación no se intenta Mongo.
4. Reintentar de forma idempotente y registrar estados/errores; un diagnóstico detecta pendientes sin operación, documentos huérfanos y sesiones completadas sin documento dentro de límites de lectura. Tras límite de reintentos o conflicto de contenido, intervención explícita; ninguna eliminación compensatoria automática. La lectura comunica `pendiente` o datos ausentes. No afirmar transacción distribuida.

La operación conserva en SQL un payload durable duplicado de la bitácora para reintento y un hash de solicitud; Mongo sigue siendo fuente de verdad del documento confirmado. No hay política implementada de purga, cifrado o control de acceso, por lo que solo deben usarse datos ficticios. El backend bloquea la fila de operación y de sesión durante el intento Mongo para serializar trabajadores; una caída tras Mongo y antes del commit SQL se resuelve comparando exactamente el documento deseado al reintentar. Se probaron versión obsoleta, caída Mongo y fallo SQL inyectado; aún no hay pruebas de rendimiento, eliminación ni todos los puntos de fallo.
