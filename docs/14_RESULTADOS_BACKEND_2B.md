# Resultados reales de backend — etapa 2B

Fecha: 18/11/2026. Entorno Windows, Node 24.18.0, Docker Engine 29.9.3 y contenedores `fitgraph3-local`; PostgreSQL 16.16, MongoDB 7.0.48 y Neo4j 2026.10.2 Community. API Express y drivers oficiales locales; sin frontend. Véase [README y ejecución](../../FitGraph-backend/README.md).

## Pruebas ejecutadas

| Comando / prueba | Resultado real y alcance |
|---|---|
| `npm.cmd test` | 6/6 unitarias aprobadas: validaciones, hash estable, idempotencia Mongo y versión, middleware de error, controlador health y límite de reintentos. |
| `npm.cmd run test:integration` | Última ejecución: 6/6 pruebas/subpruebas aprobadas; comprobaron explícitamente los tres contenedores, sus etiquetas y puertos antes de escribir. |
| Health y lecturas | HTTP 200 con tres motores disponibles; ejercicio EX-01, rutina R001 y usuario U001 recuperados mediante API. Valores inválidos: 400; sesión planificada inexistente: 404. |
| Creación integrada concurrente | Dos solicitudes simultáneas con igual clave devolvieron 201 y el mismo UUID; la vista obtuvo usuario SQL, bitácora Mongo, sesión S001 y ejercicio EX-01 Neo4j. Misma clave y entrada distinta: 409. |
| Edición | Versión 1 → 2; repetición con la misma clave mantuvo versión 2; escritura con versión obsoleta y otra clave respondió 409. |
| Conflicto SQL simulado después de escribir Mongo | Se provocó una división por cero real en la transacción SQL después de insertar Mongo; respuesta 503 `OPERACION_INCIERTA` con identificador. La operación quedó pendiente; reintento completó sin duplicar el documento. El disparador del error fue inyectado por la prueba. |
| Mongo realmente detenido | La prueba verificó la etiqueta del contenedor y detuvo solo `fitgraph3-local-mongodb-1`; health respondió 503 solo para Mongo, creación respondió 503 con operación pendiente e intento 1. Se restauró Mongo; un proceso nuevo `node src/server.js` recuperó automáticamente la operación, completada con intento 2. Los tres contenedores quedaron activos. |
| Conciliación | La API detectó los dos documentos huérfanos de 2A.5 y la sesión semilla pendiente sin operación; no los alteró. |
| `npm.cmd audit --omit=dev --audit-level=high` | 0 vulnerabilidades reportadas en esta ejecución. |

Las pruebas usaron datos ficticios que permanecen en los motores. Tras la ejecución final había 5 usuarios de prueba identificados por alias `PRUEBA API 2B`, 14 sesiones completadas de pruebas, 19 operaciones completadas, la sesión semilla anterior aún pendiente sin operación y 17 bitácoras, incluyendo los dos huérfanos de la etapa 2A.5. No se borraron datos ni volúmenes. Las cifras dependen de las ejecuciones; las pruebas crean más datos en cada corrida. La ejecución final registró sesión integrada `67235eb4-adfb-46c6-a342-5105b44d61e3`, sesión de fallo SQL simulado `f02b3428-b654-4397-9bfd-18e5f7c380ec` y sesión de recuperación por caída real `02747049-6336-4ce7-8c89-1c9e326123c1`.

## Límites y trabajo pendiente

- Los tres motores participan en un flujo real a través de la API; no se ha probado interfaz ni despliegue público. La API escucha solo en loopback y no implementa autenticación, autorización, cifrado del payload SQL ni política de retención; utilizar únicamente con datos ficticios.
- No se configuró CORS. El futuro frontend Vite necesitará un proxy local o una política de orígenes acordada y probada.
- La recuperación automática se limita a operaciones `pendiente` y un máximo configurable de intentos; errores terminales requieren intervención explícita. No existe proceso de reparación automática para documentos sin sesión o sesiones sin operación. `GET /conciliacion` es diagnóstico, con límites de lectura; no modifica datos.
- La prueba de PostgreSQL posterior a escritura Mongo inyectó el fallo SQL; no se detuvo PostgreSQL. El rechazo de duplicado y fallo Mongo se probaron realmente. No se ha medido rendimiento ni concurrencia a escala, ni se ha probado caída de proceso en cada punto exacto del commit.
- La semilla SQL previa está pendiente sin registro de operación; el backend no la marca automáticamente completada. Los dos documentos huérfanos de 2A.5 se conservaron y no se reconciliaron sin información suficiente.
