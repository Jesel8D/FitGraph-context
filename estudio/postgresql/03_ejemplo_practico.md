# PostgreSQL: registro de un entrenamiento

Cuando un usuario registra un entrenamiento, la API crea una fila en `sesiones_realizadas` con su UUID, `usuario_id`, fecha, estado `pendiente` y, si se proporciona, el identificador de la sesión planificada en Neo4j. En la misma transacción registra una operación con clave idempotente y datos para reproducir la escritura de la bitácora.

La clave foránea asegura que el usuario exista en PostgreSQL. Después de crear o verificar la bitácora en MongoDB, el coordinador marca la sesión como `completada`. Si hay un fallo, el estado y la operación permiten conocer que el proceso no terminó y, en determinados casos, reintentarlo.

La siguiente consulta, basada en la lectura de sesión del repositorio, muestra el usuario y estado de una sesión; `$1` representa su UUID:

```sql
SELECT s.*, u.alias, u.id_usuario_grafo, u.activo AS usuario_activo
FROM sesiones_realizadas s
JOIN usuarios u ON u.id = s.usuario_id
WHERE s.id = $1;
```

Las series no son columnas de esta tabla: su detalle se consulta en MongoDB mediante el identificador de sesión.

Fuente: [repositorio SQL](../../../FitGraph-backend/src/repositories/postgres.js) y [coordinador](../../../FitGraph-backend/src/services/coordinator.js).
