# Modelos de información y diccionario — FitGraph 3.0

Derivado el 18/11/2026 de los esquemas y código existentes: [SQL](../../FitGraph-database/postgres/001_schema.sql), [validador Mongo](../../FitGraph-database/mongodb/001_crear_coleccion.js), [validación API](../../FitGraph-backend/src/validators.js) y [copias Cypher verificadas](../../FitGraph-database/neo4j/modelo-2.2/README.md). Los originales de fuentes locales siguen privados e ignorados; el ZIP original no está disponible. Las copias G1 no tienen commits todavía. No implica que todas las reglas lógicas sean restricciones nativas.

## Modelo conceptual común

```mermaid
erDiagram
  USUARIO ||--o{ SESION_REALIZADA : realiza
  USUARIO o|--o| USUARIO_GRAFO : corresponde
  USUARIO_GRAFO ||--o{ RUTINA : posee
  RUTINA ||--o{ SESION_PLANIFICADA : contiene
  SESION_PLANIFICADA ||--o{ EJERCICIO_PROGRAMADO : programa
  EJERCICIO_PROGRAMADO }o--|| EJERCICIO : referencia
  SESION_REALIZADA }o--o| SESION_PLANIFICADA : referencia_opcional
  SESION_REALIZADA ||--o| BITACORA : detalle_confirmado
  BITACORA ||--|{ EJERCICIO_REALIZADO : contiene
  EJERCICIO_REALIZADO ||--|{ SERIE : contiene
  EJERCICIO_REALIZADO }o--|| EJERCICIO : referencia
  SESION_REALIZADA ||--o{ OPERACION : coordina
```

Cardinalidades intermotor expresan contrato de aplicación, no FK distribuida. Una sesión pendiente puede no tener bitácora; el índice Mongo permite como máximo una por sesión y no comprueba SQL. La planificación representa lo previsto, no demuestra una ejecución. La API valida que una planificación pertenezca al usuario mapeado, pero no exige que todo ejercicio ejecutado aparezca en esa planificación.

## PostgreSQL — diccionario físico

| Tabla y campo | Tipo / regla implementada | Uso y relaciones |
|---|---|---|
| `usuarios.id` | UUID, PK | Identidad operativa. |
| `usuarios.alias` | text, no nulo, 1–80 caracteres tras recorte | Nombre de demostración. |
| `usuarios.id_usuario_grafo` | text opcional, único y no vacío | Referencia externa al `Usuario.id_usuario` Neo4j; sin FK intermotor. |
| `usuarios.activo`, `creado_en` | boolean y timestamptz no nulos, valores por defecto | Estado y fecha de creación. |
| `sesiones_realizadas.id` | UUID, PK | Identificador compartido con Mongo como cadena minúscula. |
| `sesiones_realizadas.usuario_id` | UUID, FK no nula a usuarios, `ON DELETE RESTRICT` | Un usuario puede tener muchas sesiones. |
| `id_sesion_planificada_grafo` | text opcional, no vacío si existe | Referencia a `Sesion.id_sesion` del grafo. |
| `realizada_en`, `creado_en`, `actualizado_en` | timestamptz no nulos | Fecha realizada y auditoría temporal; API exige ISO con zona. |
| `sesiones_realizadas.estado` | `pendiente`, `completada`, `error`, `anulada` | Distingue confirmación y fallos; `anulada` no se expone como baja por API. |
| `operaciones_persistencia.id`, `sesion_id` | UUID PK y FK no nula a sesión, `RESTRICT` | Una sesión puede tener varias operaciones. |
| `clave_idempotencia`, `tipo`, `hash_solicitud` | clave única 1–200; tipo crear/actualizar/anular bitácora; hash hex de 64 caracteres | La API implementa creación y actualización; el tipo de anulación del esquema no implica una ruta de baja. |
| `payload`, `estado`, `intentos`, `error_codigo` | JSONB objeto; estado pendiente/completada/error; intentos ≥ 0; código opcional | Trabajo durable para reintentos, contiene datos de prueba duplicados temporalmente. |
| `creado_en`, `actualizado_en` de operación | timestamptz no nulos | Seguimiento de coordinación. |

Además de índices de PK y unicidad, hay índices por usuario/fecha de sesión, sesiones pendientes/error, sesión de operación y operaciones pendientes/error. El servicio serializa intentos mediante bloqueos SQL; no existe transacción distribuida. La política de retención/cifrado de `payload` no está implementada.

## MongoDB — `fitgraph.bitacoras`

| Campo | Tipo / restricción del validador | Semántica |
|---|---|---|
| `_id` | ObjectId | Identidad interna Mongo. |
| `sesion_id` | cadena UUID minúscula, requerida, índice único `uq_bitacoras_sesion_id` | Referencia a sesión SQL; no FK. |
| `version` | entero BSON ≥ 1 | Control optimista en actualización. |
| `observaciones` | cadena opcional ≤ 2000 | Texto ficticio de la sesión. |
| `ejercicios[]` | arreglo requerido no vacío | Cada elemento requiere `id_ejercicio_grafo` de 1–100 caracteres y `series[]` no vacío. |
| `series[].numero`, `repeticiones` | enteros BSON ≥ 1 | La API rechaza números de serie repetidos y limita enteros al máximo de 32 bits. |
| `series[].carga_kg`, `rir` | números ≥ 0; RIR ≤ 10 | La API también limita carga a 100000 y cada arreglo a 100 elementos. |

El esquema Mongo rechaza propiedades adicionales en los niveles declarados y valida `strict/error`. Las reglas de la API añaden validación de existencia en Neo4j y límites que no se deben atribuir al validador Mongo. No existe RPE en este contrato.

## Grafo Neo4j 2.2 — etiquetas y propiedades de la semilla

| Etiqueta | ID único | Otras propiedades de datos recuperados |
|---|---|---|
| Usuario | `id_usuario` | `alias`, `nivel_experiencia` |
| Objetivo | `id_objetivo` | `nombre`, `descripcion` |
| Ejercicio | `id_ejercicio` | `nombre`, `nivel_minimo`, `modalidad_equipo`, `estado` |
| GrupoMuscular | `id_grupo` | `nombre`, `region` |
| PatronMovimiento | `id_patron` | `nombre`, `descripcion` |
| Equipamiento | `id_equipo` | `nombre`, `categoria` |
| EntornoEntrenamiento | `id_entorno` | `nombre`, `tipo`, `activo` |
| Rutina | `id_rutina` | `nombre`, `estado` |
| Sesion | `id_sesion` | `nombre`, `orden`; es planificación |
| EjercicioProgramado | `id_programacion` | `orden`, `series`, `repeticiones_objetivo`, `descanso_segundos` |

Relaciones dirigidas: `Usuario-[:TIENE_OBJETIVO {prioridad}]->Objetivo`, `Usuario-[:TIENE_ENTORNO]->EntornoEntrenamiento`, `EntornoEntrenamiento-[:DISPONE_DE]->Equipamiento`, `Usuario-[:POSEE_RUTINA]->Rutina`, `Rutina-[:CONTIENE_SESION]->Sesion`, `Sesion-[:SE_REALIZA_EN]->EntornoEntrenamiento`, `Sesion-[:PROGRAMA]->EjercicioProgramado`, `EjercicioProgramado-[:REFERENCIA]->Ejercicio`, `Ejercicio-[:TRABAJA {participacion}]->GrupoMuscular`, `Ejercicio-[:SIGUE_PATRON]->PatronMovimiento`, `Ejercicio-[:REQUIERE]->Equipamiento`, `Ejercicio-[:CONTRIBUYE_A]->Objetivo`.

Las reglas lógicas RI-06/07 esperan un propietario por entorno/rutina, una rutina por sesión y una sesión y ejercicio por programación. Una rutina publicada requiere al menos una sesión; cada sesión publicada, una programación y un entorno propio. Un ejercicio activo requiere al menos un músculo principal y un patrón. La carga comprueba estas reglas con auditoría, no con cardinalidades nativas generales. Hay 10 restricciones de unicidad de IDs y cuatro de nombres; `IS UNIQUE` no exige existencia de la propiedad. Ver [auditoría corregida](../../FitGraph-database/neo4j/03_auditoria_ri04_corregida.cypher) y [resultados](13_RESULTADOS_PERSISTENCIA_2A5.md). Las características de otros datos no previstos en la semilla no se infieren aquí.
