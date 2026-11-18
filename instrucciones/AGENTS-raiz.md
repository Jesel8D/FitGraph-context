# FitGraph: instrucciones compartidas

Antes de trabajar, lee `FitGraph-context/AGENTS.md`, `FitGraph-context/docs/00_ESTADO_ACTUAL.md` y `FitGraph-context/docs/06_PLAN_EJECUCION.md`, y el AGENTS del componente correspondiente. La copia canónica de este archivo está en `FitGraph-context/instrucciones/AGENTS-raiz.md`.

- Carpetas hermanas: `FitGraph-context` (documentación), `FitGraph-database` (persistencia), `FitGraph-backend` (API), `FitGraph-frontend` (interfaz). Su estado Git debe comprobarse; no asumir que son repositorios.
- Arquitectura propuesta: interfaz → API → repositorios → PostgreSQL, MongoDB y Neo4j. Distinguir sesiones planificadas en grafo de realizadas en SQL y detalle en documentos.
- Inspecciona archivos, Git, ramas y remotos antes de editar; conserva modificaciones previas. No borres ni sobreescribas trabajo existente, no alteres servicios o volúmenes y no ejecutes cargas destructivas.
- No publiques fuentes locales, credenciales ni datos sensibles. No hagas commit, push o PR sin autorización explícita. Registra solo pruebas y resultados reales y clasifica las propuestas y evidencias históricas.
- Actualiza el estado, plan, decisiones, contratos, trazabilidad, bitácora y evidencias cuando corresponda. Ante decisiones no resueltas, documenta opciones y continúa lo independiente.
