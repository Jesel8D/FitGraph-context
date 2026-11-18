# Índice académico — FitGraph 3.0

Punto de entrada para revisión de la entrega. Estado y prioridades: [auditoría 2D](docs/19_AUDITORIA_ACADEMICA_2D.md) y [matriz de cumplimiento](docs/02_TRAZABILIDAD_ENTREGABLES.md). Una prueba local aprobada no equivale a una entrega oficial completada.

1. **Propuesta:** [problema, actores, objetivos y alcance](docs/01_PROBLEMA_OBJETIVOS_Y_MVP.md); [fuentes de verdad y justificación](docs/04_PROPIEDAD_Y_CONSISTENCIA.md).
2. **Modelos:** [modelo conceptual, relacional, documental, grafo y diccionario](docs/17_MODELOS_Y_DICCIONARIO.md); [esquema SQL](../FitGraph-database/postgres/001_schema.sql), [validador Mongo](../FitGraph-database/mongodb/001_crear_coleccion.js) y fuentes del grafo locales identificadas en el diccionario.
3. **Arquitectura:** [capas y comparación tecnológica](docs/03_ARQUITECTURA.md), [decisión de distribución](adr/ADR-001-distribucion-de-datos.md), [diagrama vectorial](docs/recursos/arquitectura-fitgraph.svg).
4. **Bases de datos:** [README, scripts y carga](../FitGraph-database/README.md); [resultados por motor](docs/13_RESULTADOS_PERSISTENCIA_2A5.md); [copias Cypher preparadas en G1](../FitGraph-database/neo4j/modelo-2.2/README.md). Comprobar el estado remoto; queda por verificar una instalación limpia.
5. **Consultas y operaciones:** [catálogo C-01–C-05, CRUD y flujos integrados](docs/18_CATALOGO_OPERACIONES.md); [contratos REST](docs/05_CONTRATOS_API.md).
6. **Backend:** [implementación y ejecución](../FitGraph-backend/README.md); [integración y fallos 2B](docs/14_RESULTADOS_BACKEND_2B.md).
7. **Aplicación:** [frontend y uso](../FitGraph-frontend/README.md); [refinamiento UI](docs/16_RESULTADOS_UI_UX_2C2.md); [E2E real final](docs/19_AUDITORIA_ACADEMICA_2D.md).
8. **Pruebas y entrega:** [matriz](docs/07_PLAN_PRUEBAS.md), [medición básica](docs/19_AUDITORIA_ACADEMICA_2D.md), [inventario Git y seguridad](docs/20_INVENTARIO_GIT_SEGURIDAD.md).

**Evidencias:** [registro](docs/11_EVIDENCIAS.md); los archivos fuente y capturas se conservan en `fuentes-locales/` y requieren revisión antes de compartir.

**Póster ETEIA:** [textos, referencias, figuras y tareas](docs/08_POSTER_ETEIA.md). Autores, afiliación, enlace accesible y envío aún sin confirmar.

**Continuidad:** [estado](docs/00_ESTADO_ACTUAL.md), [pendientes y riesgos](docs/09_DECISIONES_PENDIENTES.md), [plan](docs/06_PLAN_EJECUCION.md) y [bitácora](docs/10_BITACORA_AVANCES.md).
