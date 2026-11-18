# Plan de ejecución — 18 al 27 de noviembre de 2026

Fechas del plan adjunto: póster 25/11 a las 23:59 y entrega académica 27/11; confirmar con los responsables. El avance indicado es de esta máquina, no extrapolado del histórico. API y recorrido frontend real probados localmente; quedan seguridad, rendimiento, revisión académica y entrega.

| Fecha | Actividad y dependencia | Criterio verificable | Estado |
|---|---|---|---|
| 18 | Inspeccionar fuentes y carpetas, preservar histórico, documentar alcance, responsabilidades y riesgos. | Archivos presentes y fuentes identificadas; Git inspeccionado. | Documentado; revisión por equipo pendiente. |
| 18 | Etapa 2A: remotos, SQL/Mongo y Compose aislado. | Archivos y configuración comprobados; pruebas contra motores pendientes en ese momento. | Implementado; el bloqueo inicial de Docker se resolvió en 2A.5. |
| 18 | Etapa 2A.5: validar persistencia y cargar grafo aislado. | Pruebas reales por motor y evidencia; carga sin modificar grafo histórico. | Pruebas individuales realizadas; auditoría histórica corregida; integración realizada después en 2B. |
| 18 | Etapa 2B: API y coordinación de los tres motores. | Creación y consulta integradas, fallos parciales y recuperación probados. | Flujo API probado en entorno aislado; frontend realizado después en 2C. Seguridad y rendimiento integral pendientes. |
| 18 | Etapas 2C/2C.1: interfaz y pruebas de navegador. | Seis pantallas y recorrido real con capturas. | APROBADO en entorno local; ocho capturas disponibles y límites documentados. |
| 18 | Etapa 2C.2: pulido visual y regresión. | Navegación responsive, registro seguro y recorrido real con nueva evidencia. | APROBADO para alcance local; [resultados y límites](16_RESULTADOS_UI_UX_2C2.md). |
| 18 | Etapa 2D: auditoría, E2E final y material de entrega. | Matriz, modelos, catálogo, seguridad, medición y borrador de póster. | Realizado; [entrega final aún pendiente](19_AUDITORIA_ACADEMICA_2D.md). |
| 18 | G1: preparación de respaldo multiproyecto. | Copias Neo4j verificadas, clasificación y plan de publicación. | Preparado localmente; revisión humana, respaldo privado y autorización de commits/pushes pendientes. |
| 19 | Confirmar repositorios/remotos, acceso y código histórico; decidir identidad y estados. | Origen y ramas identificadas; mapeo legado aprobado; sin alterar el grafo. | Pendiente. |
| 20 | Diseñar SQL/Mongo y datos ficticios coherentes; revisar scripts recuperados. | Modelos, restricciones y estrategia de escritura revisados. | Pendiente. |
| 21 | Preparar persistencia reproducible aislada y pruebas de integridad; verificar acceso no destructivo a Neo4j. | Pruebas por motor con resultados guardados. | Pendiente. |
| 22 | Implementar API y coordinación durable, lectura de grafo; depende de bases y decisiones de identidad. | Contratos y casos normales/errores probados. | Pendiente. |
| 23 | Interfaz mínima: rutinas, registro y consulta de bitácora. | Flujo real por API; no datos simulados como reales. | Pendiente. |
| 24 | Pruebas integradas, reintentos, conciliación, medición básica y capturas. | Evidencias reproducibles con limitaciones. | Pendiente. |
| 25 | Redactar póster desde evidencias, revisar PDF y QR; enviar antes de 23:59. | PDF y envío confirmados. | Pendiente. |
| 26 | Completar ocho entregables, instalación y demostración; resolver defectos prioritarios. | Revisión cruzada por lista de entregables. | Pendiente. |
| 27 | Ensayo y entrega final. | Entrega y acceso confirmados. | Pendiente. |

Orden crítico: fuentes y acceso → identidad/modelos → persistencia → API → interfaz → pruebas/evidencia → póster. En caso de retraso, priorizar una lectura integrada real y consistencia de escritura sobre ampliaciones del producto. No presentar funcionalidades pendientes como logradas.

Las filas previstas del 19 al 23 se conservan como planificación original: sus implementaciones locales se adelantaron el 18; aún requieren revisión de equipo, reproducibilidad independiente y cierre de los hallazgos 2D, no repetir el desarrollo.
