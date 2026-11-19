# PostgreSQL: implementación

El esquema contiene tres tablas con claves primarias UUID:

- `usuarios`: alias, estado `activo` y `id_usuario_grafo` opcional y único.
- `sesiones_realizadas`: referencia obligatoria `usuario_id` a `usuarios`, fecha `realizada_en`, referencia opcional a sesión planificada y estado.
- `operaciones_persistencia`: referencia `sesion_id` a la sesión, clave idempotente única, tipo, hash, `payload`, estado e intentos.

Las claves foráneas usan `ON DELETE RESTRICT`. Hay restricciones para alias, identificadores externos no vacíos, estados, formato del hash, objeto JSON y número de intentos. Los estados permitidos de sesión son `pendiente`, `completada`, `error` y `anulada`; este último no tiene ruta de baja en la API actual. Los estados de operación son `pendiente`, `completada` y `error`.

Los índices cubren usuario y fecha de sesión, sesiones pendientes o con error, operaciones por sesión y operaciones pendientes o con error. Las claves únicas también cuentan con índices de unicidad.

El backend crea y consulta usuarios y sesiones; coordina la creación y actualización de bitácoras mediante operaciones durables. Utiliza transacciones y bloqueos SQL para serializar intentos y confirmar la sesión después de verificar MongoDB. El esquema admite `anular_bitacora`, pero el coordinador actual no implementa esa operación.

Fuentes: [esquema](../../../FitGraph-database/postgres/001_schema.sql), [repositorio](../../../FitGraph-backend/src/repositories/postgres.js) y [coordinador](../../../FitGraph-backend/src/services/coordinator.js).
