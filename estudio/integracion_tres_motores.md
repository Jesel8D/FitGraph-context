# Integración de los tres motores

FitGraph usa tres bases porque el proyecto académico busca integrar los paradigmas relacional, documental y de grafos. Una sola base podría resolver el problema con otro diseño, pero aquí la separación permite estudiar cómo colaborar entre modelos especializados; también añade complejidad de coordinación.

- **PostgreSQL** conserva usuarios, sesiones realizadas y operaciones durables con sus estados.
- **MongoDB** conserva la bitácora de ejecución: ejercicios, series y versión.
- **Neo4j** conserva la planificación y el conocimiento deportivo conectado. Sus sesiones son planificadas.

```mermaid
flowchart LR
    U[Usuario] --> API[API y coordinador]
    API -->|Valida planificación y ejercicios| N[(Neo4j)]
    API -->|Sesión y operación durable| P[(PostgreSQL)]
    API -->|Bitácora por sesión| M[(MongoDB)]
    API -->|Confirma estado| P
```

Al registrar un entrenamiento, la API valida el usuario y los identificadores del grafo; si se indica una sesión planificada, comprueba su pertenencia al usuario mapeado. Luego crea en una transacción SQL la sesión y una operación pendientes. La operación incluye la clave idempotente, un hash y el contenido necesario para reintentar. Después el coordinador crea o verifica la bitácora en MongoDB y marca sesión y operación como completadas en PostgreSQL. Neo4j se consulta en este flujo, no se escribe.

Si MongoDB falla, no se informa éxito completo: la operación puede quedar pendiente para reintento. Si MongoDB escribió pero falla la confirmación SQL, el reintento compara el documento esperado y evita duplicarlo. Al iniciar, el backend intenta recuperar hasta 50 operaciones pendientes elegibles; también existe un reintento explícito. Los conflictos o el agotamiento de intentos llevan a error y requieren intervención. El diagnóstico de conciliación identifica algunas inconsistencias dentro de límites de lectura, pero no las repara automáticamente; tampoco hay eliminación compensatoria automática.

No existen transacciones ACID distribuidas entre los tres motores ni claves foráneas entre ellos. La coordinación reduce fallos concretos, pero puede haber inconsistencias que requieran revisión. Una lectura integrada combina referencias y datos de las tres fuentes; no implica que todas almacenen exactamente la misma información. El payload durable duplica temporalmente contenido de la bitácora para recuperación y no tiene una política de purga implementada.

Fuentes: [coordinador](../../FitGraph-backend/src/services/coordinator.js), [propiedad y consistencia](../docs/04_PROPIEDAD_Y_CONSISTENCIA.md), [contratos](../docs/05_CONTRATOS_API.md) y [resultados 2B](../docs/14_RESULTADOS_BACKEND_2B.md).
