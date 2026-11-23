# 01 · Pruebas reales en Kubuntu

Fecha local **22/11/2026**, hora de Ciudad de México. Clones y dictamen en [00](00_DICTAMEN_ACTUALIZADO.md). IDs y sesiones de esta auditoría son ficticios.

## Entorno e instalación limpia

- Ubuntu 24.04.5 LTS con KDE Plasma 5.27.12. Docker Engine 29.1.3, Compose 2.40.3, Node 24.18.0, npm 11.16.0, Git 2.43.0 y Chrome 157.0.8103.38. API y Vite en `127.0.0.1:3000` y `127.0.0.1:5173`.
- `ss -ltnH`, `docker ps -a`, `docker volume ls` y `docker network ls` confirmaron los puertos 3000, 5173, 55432, 57017, 57474 y 57687 libres, sin contenedores, red ni volúmenes de `fitgraph3-local`. JSONBench y Juice Shop tenían asignaciones detenidas para 27017 y 3000 respectivamente. Los 54 contenedores previos conservan su ID, nombre y estado detenido, y los cuatro volúmenes previos siguen presentes.
- Se usó el nombre del [Compose](../../FitGraph-database/compose.integrado.yaml) porque estaba libre y las suites verifican por nombre e IP los contenedores. Docker creó `fitgraph3-local_default`, los tres volúmenes nombrados `fitgraph3-local_{postgres,mongodb,neo4j}_data` y dos anónimos nuevos para `/data/configdb` de Mongo y `/logs` de Neo4j. Los scripts SQL/Mongo se montaron en solo lectura. Los cuatro puertos Docker quedaron publicados en loopback. No se requirió un override de puertos. [Log de Compose](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/compose-up.log)
- Los dos `.env` faltaban. Con autorización se prepararon archivos privados temporales `database.env` y `backend.env` con permisos `0600`, tomando los nombres de `.env.example` y generando tres contraseñas aleatorias exclusivas. Compose requiere `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD` y `NEO4J_PASSWORD`. El backend enlaza esas identidades mediante `PGUSER`, `PGPASSWORD`, `MONGO_USER`, `MONGO_PASSWORD` y `NEO4J_PASSWORD`, más hosts, puertos, bases, usuario Neo4j y `MONGO_AUTH_SOURCE` del ejemplo. Las credenciales corresponden a estos volúmenes concretos.
- Backend y frontend se ejecutaron en copias temporales de `git archive HEAD`, con `npm ci --no-audit --no-fund` sobre cada lockfile. npm informó de la política de scripts de instalación de `esbuild` en frontend y el build terminó correctamente con la configuración vigente. Las salidas quedaron fuera de los clones.

Desde `FitGraph-database`, con la ruta privada definida en `$ENV_DB`, se ejecutó esta secuencia.

```sh
docker compose --env-file "$ENV_DB" -f compose.integrado.yaml config --quiet
docker compose --env-file "$ENV_DB" -f compose.integrado.yaml up -d
docker compose --env-file "$ENV_DB" -f compose.integrado.yaml ps
node tests/contratos_estaticos.cjs
(cd neo4j/modelo-2.2 && sha256sum -c SHA256SUMS.txt)
```

Imágenes inspeccionadas mediante `docker image inspect`. La etiqueta oficial `neo4j:2026.10.2` corresponde a Community. [Imagen oficial de Neo4j](https://hub.docker.com/_/neo4j)

| Imagen | Versión en ejecución | Digest del repositorio |
|---|---|---|
| `postgres:16` | 16.16 | `sha256:3950ad7c3148ca2175ef1b6c36c9efbf78957ae8fbe8b3a5d7c35af50500382f` |
| `mongo:7` | 7.0.48 | `sha256:41e8195b2791692695e1dc9bd21cd51d0a3af05fff8ace9304a5c1acf94f1ae1` |
| `neo4j:2026.10.2` | 2026.10.2 Community | `sha256:88458a76de0704f543bab66b7df1984b36ac3f24de3c2e2d74c8fa1972ebb8cf` |

## Motores, esquemas y semillas

| Motor | Preparación y pruebas ejecutadas | Resultado observado |
|---|---|---|
| PostgreSQL | Se comprobó `pg_isready` y `pg_tables` con filtro `public`. `psql -X -v ON_ERROR_STOP=1 -f` ejecutó `001_schema.sql`, `002_semilla.sql`, `004_pruebas.sql` y `005_pruebas_crud.sql` en `/work/postgres`. Se consultaron `pg_constraint`, `pg_indexes` y filas semillas. | **Aprobado.** 0 tablas antes de inicializar, 3 después. 17 restricciones de catálogo (3 PK, 2 FK, 2 UNIQUE, 10 CHECK) y 9 índices. 1 usuario, 1 sesión `pendiente` y 0 operaciones en la semilla. Pasaron negativas PK, FK, clave idempotente, estado inválido y `DELETE` restringido sobre una fila de prueba, más ocho `PREPARE`, baja lógica y rollback. [Salida SQL](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/postgres.log) |
| MongoDB | `mongosh --quiet` autenticado contra `admin` ejecutó `001_crear_coleccion.js`, `002_semilla.js` y `004_pruebas.js` en `/work/mongodb`. Se consultaron `getCollectionInfos`, `getIndexes` y documentos. | **Aprobado con observaciones.** 0 colecciones inicialmente. `fitgraph.bitacoras` quedó con validador `strict/error`, campos obligatorios `sesion_id`, `version`, `ejercicios`, arrays no vacíos e índices `_id_` y `uq_bitacoras_sesion_id` único. Una bitácora semilla v1, con EX-01 y dos series, comparte el UUID de la sesión SQL. La prueba verificó lectura anidada, duplicado 11000, inserción y edición inválidas 121, edición v2 y versión obsoleta. Conservó un huérfano ficticio reportado en [02](02_INTEGRIDAD_ENTIDADES_RELACIONES.md). [Salida MongoDB](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/mongo.log) |
| Neo4j | `cypher-shell -d neo4j` autenticado. Conteos iniciales y aplicación por stdin de `01_schema.cypher` y `02_datos_demo.cypher` del clon con 10/10 hashes correctos. Consultas `MATCH`, `SHOW CONSTRAINTS`, auditoría RI-04 corregida, C-01 a C-05 y `05_prueba_unicidad_espera_error.cypher` en transacción sin commit. | **Aprobado con observaciones.** Inicial 0 nodos, 0 relaciones, 0 restricciones. Carga 37 nodos, 60 relaciones, 14 restricciones de unicidad (10 de ID, 4 de nombre), 10 etiquetas y 12 tipos. Las 15 consultas de incumplimiento de la auditoría corregida devolvieron 0 filas. Duplicado U001 rechazado por unicidad y conteo U001 siguió en 1. Un nodo aislado, `Equipamiento/EQ-COL`, observado en la semilla. [Salida Neo4j](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/neo.log) |

| Consulta Neo4j | Resultado real con datos de semilla |
|---|---|
| C-01 por músculo y patrón | 4 filas, EX-02, EX-06, EX-03 y EX-01 para pectoral principal y empuje horizontal. |
| C-02 compatibilidad por usuario y entorno | 2 filas, EX-02 y EX-04, ambos con objetivo Hipertrofia. |
| C-03 alternativas candidatas | 2 filas, EX-02 y EX-06, niveles principiante y avanzado. |
| C-04 rutina con sesiones, ejercicios y músculos | 5 filas músculo-ejercicio, 3 programaciones de `S001` en `R001`. |
| C-05 faltantes y no evaluable | `S002/EP-04` dio `NO_EVALUABLE`. `S003/EP-05` dio `INCOMPATIBLE`, equipo faltante `Barra` y `Banco`. |

## API, navegador y pruebas de fallo

| Comando o comprobación | Resultado |
|---|---|
| `npm test` en backend | **7/7** unitarias. |
| `npm test` y `npm run build` en frontend | **5/5** unitarias. TypeScript y Vite compilaron con éxito. |
| `DOTENV_CONFIG_PATH="$ENV_API" node src/server.js` y `./node_modules/.bin/vite --host 127.0.0.1` en las copias | Inicio de API y frontend. `GET /api/health` vía proxy devolvió HTTP 200 y los tres motores `disponible`. |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/google-chrome npm run test:e2e -- tests/e2e/states.spec.ts` | **11/11** en Chrome con API simulada. Cubre, entre otros, estados de red y validación, reintento al recargar y navegación responsive. [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/ui-simulada.log) |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/google-chrome npm run test:e2e -- tests/e2e/real-flow.spec.ts` | **1/1** con los tres motores reales. Navegó las seis pantallas, seleccionó Ana demo, abrió `R001` y `S001`, consultó `EX-01` y guardó la sesión desde el formulario. Doble clic produjo un POST con clave idempotente y HTTP 201. Historial y detalle mostraron la única fila de la sesión, su planificación y su carga. [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/ui-real.log) |
| `node reload-auditoria.cjs` en la copia temporal del frontend | **Aprobado.** Contexto nuevo de Chrome, historial visible y, tras `page.reload()`, reapertura del historial con la misma nota, `23.5 kg` y `Torso A`. Historial, detalle y bitácora HTTP 200. Una coincidencia del UUID en historial y bitácora idéntica a la guardada. [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/ui-recarga.log) |
| `DOTENV_CONFIG_PATH="$ENV_API" npm run test:integration` | **Falló**, salida 1. Cuatro subcasos pasaron. Un subcaso falló en la línea 59 de [flow.test.js](../../FitGraph-backend/tests/integration/flow.test.js#L59), al buscar dos UUID históricos en conciliación. Las aserciones de edición y versionado anteriores a esa línea pasaron. Node contabilizó 4 pases y 2 fallos al incluir el test padre. [Salida original](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/integracion-original.log) |
| `DOTENV_CONFIG_PATH="$ENV_API" node --test --test-concurrency=1 tests/integration/fixture-kubuntu.audit.js` | **6/6** con la copia temporal, cinco subcasos y el test padre. Se sustituyó solo la declaración de los UUID históricos por el huérfano observado en la prueba Mongo de esta corrida. La suite versionada sigue en el estado anterior. [Copia temporal](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/backend/tests/integration/fixture-kubuntu.audit.js) · [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/integracion-fixture-local.log) |
| Fallos y recuperación en ambas corridas del backend | Caída real de Mongo en el contenedor propio, `health` 503, operación pendiente, recuperación con backend nuevo al segundo intento. Fallo SQL **inyectado** con `SELECT 1/0` tras aplicar Mongo, HTTP 503 `OPERACION_INCIERTA`, reintento HTTP 200 y un documento. POST concurrente con misma clave devolvió el mismo UUID, con payload distinto 409. |
| Caídas individuales PostgreSQL y Neo4j | `docker stop` seguido de `docker start` de cada contenedor propio por separado, con la API arriba y sin escrituras de prueba durante las caídas. `health` pasó a 503 e identificó únicamente el motor detenido. Tras cada reinicio volvió a 200 con los tres disponibles. [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/caidas-individuales.log) |
| `node relaciones-auditoria.mjs` en la copia temporal del backend | **Aprobado** en ocho casos HTTP y contraste de los tres motores. Los casos, referencias y conteos se detallan en [02](02_INTEGRIDAD_ENTIDADES_RELACIONES.md). [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/relaciones.json) |

La sesión creada por la interfaz es **`6c1b059b-3caf-4211-9965-27e504bdc36c`**. Las ocho capturas del caso versionado y la novena de recarga están en almacenamiento temporal. El timestamp del nombre está en UTC. [Respuesta sanitizada](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/FitGraph-context/fuentes-locales/evidencias-2c2/2026-11-23T05-11-31-745Z-4e847b65/respuesta_backend_sin_credenciales.json) · [Detalle integrado](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/FitGraph-context/fuentes-locales/evidencias-2c2/2026-11-23T05-11-31-745Z-4e847b65/Figura_08_Detalle_integrado.png) · [Detalle tras recarga](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/FitGraph-context/fuentes-locales/evidencias-2c2/2026-11-23T05-11-31-745Z-4e847b65/Figura_09_Tras_recarga.png)

## Rendimiento básico de lectura

`node FitGraph-context/scripts/medir_lecturas_2d.cjs 6c1b059b-3caf-4211-9965-27e504bdc36c`. Ryzen 7 5700X, 16 hilos y 31 GiB RAM, con datos de semilla más el recorrido E2E (1 usuario, 2 sesiones, 1 operación y 3 documentos, incluido el huérfano de prueba). Dos calentamientos y diez lecturas secuenciales por ruta. Las 48 solicitudes devolvieron HTTP 200. [Salida](/tmp/fitgraph-auditoria-kubuntu.F4uJHUpm/rendimiento.log)

| Ruta | Mediana ms | Máximo ms | Bytes |
|---|---:|---:|---:|
| `/usuarios` | 2.65 | 2.91 | 158 |
| `/ejercicios` | 6.28 | 11.59 | 1091 |
| `/rutinas` | 5.00 | 8.16 | 326 |
| `/sesiones-realizadas/{id}` | 10.68 | 14.65 | 2512 |

## Casos sin ejecutar y límites

- Las 11 comprobaciones HTTP con dobles del antecedente Windows carecen de fuente en los clones. Se ejecutaron los casos HTTP disponibles en Kubuntu con motores reales y los 11 de Chrome con simulación explícita.
- Quedaron fuera de la ejecución la auditoría Neo4j original con RI-04 incorrecta, el borrado físico Mongo/Neo4j, las escrituras durante caída de PostgreSQL o de Neo4j, la recuperación tras agotar reintentos en motores reales, pruebas de carga y evaluación formal de accesibilidad. El fallo SQL de confirmación se inyectó en una conexión real.
- La medición cubre lecturas secuenciales locales. Escrituras bajo carga, concurrencia de volumen, umbrales y validación por un evaluador independiente quedan sin verificar. Las evidencias temporales son locales y pueden desaparecer al reiniciar o al limpiar `/tmp`.
