# Resultados reales de persistencia — etapa 2A.5 reanudada

Fecha: 18/11/2026; entorno Windows Docker Desktop, contexto `desktop-linux`, Engine 29.9.3 linux/amd64. Se usó exclusivamente el proyecto `fitgraph3-local`. Antes de iniciarlo no existían contenedores ni volúmenes de ese proyecto y los puertos 55432, 57017, 57474 y 57687 no tenían escucha. Existían recursos de otro proyecto que se conservaron. Se generó `.env` local ignorado con contraseñas aleatorias, sin imprimirlas ni versionarlas. `docker compose --project-name fitgraph3-local --env-file .env -f compose.integrado.yaml config --quiet` y `up -d` terminaron con éxito. Los tres servicios quedaron activos; PostgreSQL saludable.

Se comprobaron los volúmenes nombrados `fitgraph3-local_postgres_data`, `fitgraph3-local_mongodb_data`, `fitgraph3-local_neo4j_data`; Docker creó además volúmenes anónimos para `/data/configdb` de MongoDB y `/logs` de Neo4j. No se borraron volúmenes ni se usó `down -v`. Antes de la carga: PostgreSQL sin tablas públicas, MongoDB `fitgraph` sin colecciones, Neo4j con 0 nodos, 0 relaciones y 0 restricciones.

## Matriz de resultados

| Prueba | Resultado observado | Estado |
|---|---|---|
| PostgreSQL 16.16: `001_schema.sql`, `002_semilla.sql` | Ambos exit 0; 3 tablas, 17 restricciones de tabla y 9 índices en catálogo. | APROBADO |
| PostgreSQL: `004_pruebas.sql` | Exit 0; PK duplicada, clave idempotente duplicada, FK inexistente, estado inválido y eliminación de usuario referenciado rechazados; `ROLLBACK`. | APROBADO para los casos del script. |
| PostgreSQL: `005_pruebas_crud.sql` | Exit 0; ejecutó los ocho `PREPARE`, consultó y modificó registros ficticios, desactivó/anuló lógicamente y verificó rollback. Consulta posterior confirmó 0 usuarios con los IDs de prueba SQL. | APROBADO |
| MongoDB 7.0.48: `001_crear_coleccion.js`, `002_semilla.js` | Exit 0; colección `bitacoras`, validador `strict`, índices `_id_` y `uq_bitacoras_sesion_id` único. | APROBADO |
| MongoDB: `004_pruebas.js` corregido | Exit 0: inserción y lectura anidada, edición por versión, versión obsoleta, duplicado y RIR inválido; una segunda ejecución añadió prueba de inserción inválida, también exit 0. | APROBADO para los casos ejecutados. |
| MongoDB: borrado físico | La función de mantenimiento no se ejecutó, para no borrar documentos persistentes. | PENDIENTE por restricción de conservación. |
| Neo4j 2026.10.2 Community: esquema y semilla 2.2 | Archivos recuperados con hash comprobado, exit 0. Nueva instancia: 37 nodos, 60 relaciones, 10 etiquetas, 12 tipos de relación, 14 restricciones de unicidad. | APROBADO en instancia nueva; coincide con cifras históricas pero es observación independiente. |
| Neo4j C-01 | Exit 0: EX-02, EX-06, EX-03, EX-01; activos de pectoral y empuje horizontal. | APROBADO para la semilla. |
| Neo4j C-02 | Exit 0: EX-02 y EX-04 para U001 en ENT-ANA-C. | APROBADO para la semilla. |
| Neo4j C-03 | Exit 0: EX-02 y EX-06 como candidatos. No filtra nivel individual ni seguridad clínica. | APROBADO conforme al alcance de la consulta. |
| Neo4j C-04 | Exit 0: 5 filas de músculos para tres ejercicios de R001/S001. | APROBADO para la semilla. |
| Neo4j C-05 | Exit 0: S002 `NO_EVALUABLE`; S003 `INCOMPATIBLE`, faltan Barra y Banco. | APROBADO para la semilla. |
| Auditoría histórica `03_auditoria.cypher` | Exit 0, pero RI-04 reportó incorrectamente los siete ejercicios por precedencia en la condición de `Rutina`. | FALLIDO: falsos positivos de la consulta histórica. |
| `neo4j/03_auditoria_ri04_corregida.cypher` | Copia nueva con paréntesis corregidos, sin modificar original; exit 0, inventarios esperados y ninguna fila de infracción para las consultas incluidas. | APROBADO para estos datos y comprobaciones; no garantiza todas las RI. |
| Neo4j: `05_prueba_unicidad_espera_error.cypher` | Rechazo esperado, exit 1 por restricción de `Usuario.id_usuario`; después U001=1, nodos=37, relaciones=60. | APROBADO: fallo esperado controlado, sin duplicación. |

Comandos usados por motor: `docker exec fitgraph3-local-postgres-1 psql -U fitgraph_demo -d fitgraph -v ON_ERROR_STOP=1 -f /work/postgres/<archivo>`; Mongo con `docker exec fitgraph3-local-mongodb-1 ... mongosh --file /work/mongodb/<archivo>` y credenciales obtenidas dentro del contenedor; Neo4j con `docker exec -i fitgraph3-local-neo4j-1` y `cypher-shell`, alimentando el archivo por stdin y obteniendo la clave de `NEO4J_AUTH` dentro del contenedor. Las salidas de las consultas, auditorías, conteos y negativa Neo4j se conservaron en `fuentes-locales/evidencias-2a5/`, carpeta ignorada; no se guardaron contraseñas en ese registro. Las salidas PostgreSQL y Mongo se observaron en la sesión y se resumen arriba.

## Consistencia observada y límites

SQL contiene usuario `11111111-1111-4111-8111-111111111111` con referencia `U001` y sesión **realizada** `22222222-2222-4222-8222-222222222222`, estado `pendiente`, referencia a sesión **planificada** `S001`. Mongo contiene una bitácora con ese UUID, ejercicio `EX-01` y dos series ficticias. En Neo4j se verificó una ruta `U001 → R001 → S001 → EP-01 → EX-01`. Son lecturas individuales de datos ficticios, no una transacción ni prueba de integración de backend.

En SQL hay 0 operaciones en `operaciones_persistencia`; la sesión semilla pendiente no tiene trabajo de reintento durable. Mongo contiene tres bitácoras: una semilla y dos documentos ficticios creados por las dos ejecuciones del test, con `sesion_id` `6afd5287-392a-41c1-83a8-f7d56afd5287` y `6afd52dd-5599-4187-83fa-bc9c6afd52dd`, ambos marcados `PRUEBA FICTICIA` y sin sesión SQL. Se conservaron deliberadamente; son huérfanos de prueba conocidos, no datos reales ni evidencia de un reconciliador funcional. No se han probado fallos parciales, reintentos ni compensación entre motores.

Para etapa 2B están disponibles las persistencias y consultas básicas demostradas, y un grafo cargado de ejemplo. Antes de declarar un flujo integrado deben implementarse y probarse API, validación de identidad y propiedad entre motores, creación durable de operaciones para sesiones nuevas, transiciones, reintentos idempotentes, conciliación y control de documentos sin sesión SQL. No se han implementado frontend ni backend en esta etapa.
