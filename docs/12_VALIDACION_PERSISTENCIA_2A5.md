# Validación de persistencia — etapa 2A.5

**Registro histórico de la primera tentativa.** El bloqueo de Docker se resolvió y los resultados posteriores se documentan en [resultados reales](13_RESULTADOS_PERSISTENCIA_2A5.md). La prueba Mongo se modificó después para conservar sus documentos.

Fecha: 18/11/2026. Alcance: inspección y comprobaciones estáticas; el daemon Docker no estaba accesible. No se iniciaron contenedores, no se ejecutaron cargas ni pruebas contra bases y no se modificaron volúmenes o datos. Los resultados históricos no son resultados del entorno nuevo.

## Resultados observados

| Comprobación y comando | Esperado | Resultado real | Clasificación |
|---|---|---|---|
| `docker version --format 'Client={{.Client.Version}} Server={{.Server.Version}}'` y `docker info --format '{{.ServerVersion}}'` | Conexión al servidor Docker | CLI 29.9.3; ambas salidas devuelven error de conexión a `dockerDesktopLinuxEngine`, código 1. | BLOQUEADO: Docker Engine inaccesible. |
| `docker compose version` | Compose disponible | v5.7.0. | APROBADO: CLI disponible, no prueba los motores. |
| `docker compose --env-file .env.example -f compose.integrado.yaml config --quiet` | Configuración válida | Código 0. | APROBADO: validación de configuración solamente. |
| `docker compose ... config --format json` y lectura de claves con PowerShell | Tres servicios y volúmenes separados | Proyecto `fitgraph3-local`; volúmenes físicos previstos `fitgraph3-local_postgres_data`, `fitgraph3-local_mongodb_data`, `fitgraph3-local_neo4j_data`; SQL/Mongo montados solo lectura. | APROBADO para configuración; existencia y contenido real de volúmenes BLOQUEADOS. |
| `Get-NetTCPConnection -State Listen` y filtro por puertos | Puertos de host disponibles | Se enumeraron 35 sockets en escucha; no se encontraron escuchas en 55432, 57017, 57474, 57687. | APROBADO en el momento de la consulta; no reserva los puertos. |
| `Test-Path .env`, `git check-ignore -v .env` | Archivo privado configurado y excluido | `.env` no existe; regla de exclusión confirmada. `.env.example` contiene los nombres necesarios y sirve para validar Compose. | PENDIENTE: crear configuración privada de demo al iniciar; APROBADA exclusión. |
| Comparación textual de variables `${...:?}` contra `.env.example` | Nombres requeridos presentes | Las seis variables requeridas aparecen en el ejemplo; no se evaluó la seguridad de los valores. | APROBADO para presencia de nombres; PENDIENTE configuración privada. |
| `node --check` de cuatro scripts Mongo y `node tests/contratos_estaticos.cjs` | Sintaxis válida y pruebas estáticas | Cuatro códigos 0; prueba de contrato estático devolvió OK. | APROBADO solo para sintaxis y coherencia básica simulada, no motor Mongo. |
| SHA-256 de 18 archivos recuperados vs. manifiesto del JSON | Todos coinciden | 18 coincidencias, ninguna diferencia. | APROBADO respecto al manifiesto del JSON; no certifica ZIP original. |
| Inspección de Cypher 2.2 | Preservar modelo e IDs | 14 declaraciones de restricciones, 10 `MERGE` de etiquetas y 12 patrones de relaciones; U001/R001/S001/EX-01 y enlaces S001–EP-01–EX-01 figuran en la semilla. | APROBADO como inspección textual; ejecución y compatibilidad BLOQUEADAS. |

La primera tentativa de inspeccionar el JSON de Compose mediante `python -c` falló con `NameError` por comillas de PowerShell; se repitió con `ConvertFrom-Json` y se obtuvo la información de la tabla, sin imprimir valores de credenciales. Es un fallo del comando de inspección, no un resultado de una base de datos.

## Bases y consistencia

- **BLOQUEADO PostgreSQL:** `postgres/001_schema.sql`, `002_semilla.sql`, `004_pruebas.sql` y las consultas `003_crud.sql` no se han ejecutado. No se han observado tablas, claves, restricciones, índices, CRUD o rollback. El archivo `003_crud.sql` solo registra `PREPARE`; probar cada operación requiere `EXECUTE` dentro de la misma sesión y transacción aislada, con `ROLLBACK`.
- **BLOQUEADO MongoDB:** inicialización, semilla, CRUD, anidamiento, rechazo de documentos e índice único no se han probado en MongoDB. `004_pruebas.js` está preparado, no ejecutado. Su sección `finally` elimina los documentos que crea: **no ejecutarlo bajo la restricción actual de no borrar datos**; preparar una variante que conserve los datos de prueba antes de su ejecución. La semilla omite documentos con la misma sesión sin comprobar si su contenido coincide; no asumir que una ejecución repetida confirma equivalencia.
- **BLOQUEADO Neo4j:** no se ha comprobado disponibilidad de la imagen, autenticación, semántica Cypher ni se ha creado el grafo. Ambos Compose declaran `neo4j:2026.10.2`, lo que aporta compatibilidad de versión prevista, no evidencia de ejecución. `run.sh` histórico utiliza el Compose histórico y el montaje `/cypher`; no usarlo directamente con el Compose integrado. La semilla histórica usa `MERGE` y `SET`: puede actualizar propiedades si encuentra nodos existentes, aunque no se detectaron sentencias `DELETE`, `DETACH DELETE`, `DROP` o `REMOVE` en los scripts de esquema y datos. Solo cargar en base aislada comprobada vacía.
- **PENDIENTE integración:** SQL identifica una sesión realizada por UUID, Mongo usa su cadena minúscula y Neo4j contiene la sesión planificada `S001`; SQL tiene referencia a ese ID y usuario legado `U001`. La semilla Mongo refiere `EX-01`; las relaciones esperadas aparecen en el Cypher, pero no se han consultado en un grafo. Ningún motor impone FK entre bases.
- **PENDIENTE recuperación:** la tabla SQL de operaciones y los estados están definidos, pero sin backend, máquina de estados, reintentos ni reconciliación. La semilla SQL crea una sesión `pendiente` sin registro de operación: es un ejemplo manual, no trabajo recuperable automáticamente. Una escritura SQL exitosa seguida de fallo Mongo, o viceversa, requiere detectar el estado, reintentar idempotentemente y conciliar antes de marcar éxito; la política propuesta no está probada. La edición y baja requieren coordinación equivalente, aún pendiente.

## Procedimiento propuesto para Neo4j aislado — NO EJECUTADO

1. Cuando Docker funcione, revisar `docker compose --env-file .env -f compose.integrado.yaml config`, estado de proyecto, nombres/labels de volúmenes y puertos. La salida completa de `config` contiene secretos; no compartirla. Confirmar que `fitgraph3-local` y sus volúmenes no pertenecen a otro trabajo; no reutilizar el histórico de Kubuntu. Configurar `.env` privado solo si falta y con contraseñas de prueba nuevas.
2. Seguir el [README de database](../../FitGraph-database/README.md) para iniciar el entorno aislado. Confirmar identidad de proyecto, contenedor, imagen, volumen `fitgraph3-local_neo4j_data` y conexión. Verificar que no se utilice ningún proyecto Compose alternativo por variables de entorno o parámetros. En Git Bash, desde `FitGraph-database`, una consulta previa propuesta es:

```bash
printf '%s\n' 'MATCH (n) RETURN count(n) AS nodos;' 'MATCH ()-[r]->() RETURN count(r) AS relaciones;' 'SHOW CONSTRAINTS YIELD name RETURN count(name) AS restricciones;' | docker compose --env-file .env -f compose.integrado.yaml exec -T neo4j sh -c 'exec cypher-shell -u neo4j -p "${NEO4J_AUTH#neo4j/}"'
```

Comprobar que devuelve cero nodos, cero relaciones y cero restricciones; si cualquiera no es cero o hay errores, **detenerse**, no borrar ni cargar. La consulta también está pendiente de ejecución real.
3. En Git Bash, desde `FitGraph-database`, alimentar los archivos locales recuperados por stdin al Neo4j del Compose integrado, en el orden indicado. Son comandos propuestos y no verificados en este entorno; no se usa `run.sh` histórico ni su Compose:

```bash
docker compose --env-file .env -f compose.integrado.yaml exec -T neo4j sh -c 'exec cypher-shell -u neo4j -p "${NEO4J_AUTH#neo4j/}"' < ../FitGraph-context/fuentes-locales/neo4j-2.2-extraido-json/cypher/01_schema.cypher
docker compose --env-file .env -f compose.integrado.yaml exec -T neo4j sh -c 'exec cypher-shell -u neo4j -p "${NEO4J_AUTH#neo4j/}"' < ../FitGraph-context/fuentes-locales/neo4j-2.2-extraido-json/cypher/02_datos_demo.cypher
```

4. Detenerse si cualquier comando falla. Consultar conteos, etiquetas, relaciones y `SHOW CONSTRAINTS`, y después auditoría y C-01 a C-05; registrar comandos, resultados y versión reales. Los valores históricos 37/60/10/12/14 son objetivos de comparación, no resultado de la nueva instancia. La prueba negativa de unicidad solo debe ejecutarse tras confirmar que la restricción existe, en entorno desechable aislado: si falla la premisa, su `CREATE` puede insertar un nodo. No borrar datos ni volúmenes.

## Continuación

Con Docker accesible, volver a verificar puertos, volumen y `.env`, ejecutar los pasos de persistencia documentados en el README respetando la prohibición de borrar datos, preparar una variante de prueba Mongo que no elimine sus documentos, añadir ejecuciones explícitas de CRUD con aislamiento, y documentar por cada prueba entradas, esperado y observado. Comprobar si se requieren correcciones antes de declarar cada motor aprobado. No presentar integración entre tres bases hasta que exista y se pruebe el backend coordinador.
