# 03 · Pendientes de entrega académica

Fecha local **22/11/2026**. Las ocho secciones siguientes se cotejan con el índice y la matriz 2D, que citan la sección 7 de la guía final. Se buscaron `Guia_Proyecto_Final_Bases_Datos.pdf`, `INSTRUCCIONES POSTER.pdf` y `Plantilla póster.pdf` en los clones y ubicaciones locales de documentos, descargas y adjuntos, y no se localizaron los originales de FitGraph. No hubo copia pública identificable en la búsqueda. Un PDF local de cartel corresponde a otro proyecto. Las fechas **25/11/2026 a las 23:59 para el cartel** y **27/11/2026 para el proyecto final** proceden del plan local y quedan por confirmar con la fuente oficial o los responsables. [Índice](../INDICE_ACADEMICO.md) · [Matriz 2D](../docs/02_TRAZABILIDAD_ENTREGABLES.md) · [Plan](../docs/06_PLAN_EJECUCION.md)

## Ocho entregables

| Entregable | Estado al cierre | Material disponible y criterio pendiente |
|---|---|---|
| 1. Propuesta | **APROBADO CON OBSERVACIONES** | Problema, objetivos, actores y MVP en Markdown, respaldados por el caso real. Falta revisión del equipo para el documento final. [Propuesta](../docs/01_PROBLEMA_OBJETIVOS_Y_MVP.md) |
| 2. Modelos | **APROBADO CON OBSERVACIONES** | Modelo común, diccionario y modelos físicos. Incorporar la validación, cardinalidades obligatorias y límites encontrados en esta auditoría. Actualizar la referencia histórica que todavía describe copias del grafo sin commit. [Modelos](../docs/17_MODELOS_Y_DICCIONARIO.md) · [Cruce](02_INTEGRIDAD_ENTIDADES_RELACIONES.md) |
| 3. Arquitectura | **APROBADO CON OBSERVACIONES** | Diagrama, ADR, tres paradigmas, fuentes de verdad y coordinación verificados. La comparación tecnológica disponible es cualitativa. [Arquitectura](../docs/03_ARQUITECTURA.md) |
| 4. Implementación de bases de datos | **APROBADO CON OBSERVACIONES** | Esquemas, semillas y consultas de los tres motores ejecutados desde el clon. Evidenciar la carga inicial manual y el tratamiento de datos ficticios de prueba. [Pruebas](01_PRUEBAS_REALES.md) |
| 5. Consultas y operaciones | **APROBADO CON OBSERVACIONES** | C-01 a C-05 comprobadas. CRUD SQL con baja lógica, Mongo alta/lectura/edición verificadas y borrado físico de mantenimiento omitido, Neo4j de solo lectura en aplicación. Confrontar ese alcance con la guía original antes de declarar CRUD completo. [Catálogo](../docs/18_CATALOGO_OPERACIONES.md) |
| 6. Backend | **APROBADO CON OBSERVACIONES** | Contrato, errores, idempotencia y recuperación probados. Sustituir la dependencia de UUID históricos en la suite original. Prototipo sin autenticación/autorización. [Contratos](../docs/05_CONTRATOS_API.md) |
| 7. Aplicación y demostración | **APROBADO CON OBSERVACIONES** | Navegación, consulta, registro, historial y relectura tras recarga en seis pantallas. El evaluador aún debe ensayar la demostración con sus permisos y los pasos de instalación. [E2E](01_PRUEBAS_REALES.md) |
| 8. Pruebas, evidencias y entrega | **PENDIENTE** | Evidencia técnica y medición básica presentes. Falta ensamblar el paquete final y PDF, seleccionar evidencias, preparar instrucciones del evaluador y verificar el acceso y la recepción. [Registro histórico](../docs/11_EVIDENCIAS.md) |

Las capturas versionadas 2C.1, 2C.2 y 2D son históricas. Las nuevas capturas y salidas de Kubuntu son temporales. El paquete final puede seleccionar evidencia de la sesión validada en Kubuntu y referenciar su revisión Git, fecha y condiciones de ejecución. [Manifiesto G1](../docs/22_MANIFIESTO_EVIDENCIAS_G1.md) · [Evidencia Kubuntu](01_PRUEBAS_REALES.md)

## Cartel ETEIA

**PENDIENTE.** Hay borrador de texto, referencias, diagrama y selección visual preliminar. En los materiales revisados no se encontró el PDF final de FitGraph ni constancia de aprobación o envío. La reconstrucción desde el contexto 2D incluye título, autores, afiliaciones, resumen, introducción, problema, justificación, metodología, resultados, conclusiones y referencias IEEE. El contexto cita PDF y A1 vertical como formato recomendado. La guía y la plantilla originales siguen sin verificación directa en este entorno. [Borrador del cartel](../docs/08_POSTER_ETEIA.md)

Para cerrar el cartel, confirmar formato, autores, afiliaciones y plazo, maquetar los bloques y revisar que las figuras y resultados correspondan a la corrida citada. Verificar el acceso del enlace o QR si se incluye. El criterio es PDF legible, validado por el equipo y con constancia de entrega.

## Acciones mínimas para el cierre

| Prioridad | Acción pendiente | Criterio de aceptación |
|---|---|---|
| P0 | Confirmar requisitos oficiales y cerrar la entrega del cartel. | Formato y fecha confirmados, cartel aprobado y envío comprobado. |
| P0 | Completar el PDF final y el paquete de evaluación. | Ocho entregables indexados y cotejados con la guía, evidencia seleccionada, comandos de arranque desde Linux y acceso funcional a los cuatro repositorios desde la identidad del evaluador. Registro e historial reproducibles y recepción comprobada. |
| P1 | Hacer que la suite de integración versionada sea autosuficiente. | Crear o identificar fixtures de la propia corrida, comprobar los UUID reales generados y obtener salida 0 de `npm run test:integration` desde datos nuevos. |
| P1 | Acordar qué datos y reglas se presentan en la demostración. | Identificar como fixtures la sesión semilla pendiente y el documento de prueba huérfano. Separar la carga de datos de presentación de los casos de diagnóstico. Explicar sustituciones válidas, vínculo de planificación, cardinalidad lógica y alcance real del CRUD. |
| P1 | Revisar evidencia y ensayar la entrega. | Equipo valida modelos, fuentes, textos de alcance y recorrido. Persona con permisos de evaluación ensaya instalación y registra dudas sobre instrucciones o dependencias. |
| P2 | Ampliar cobertura técnica según la guía. | Pruebas de accesibilidad, escrituras o carga con condiciones y límites documentados, y casos adicionales de fallos si se solicitan. |

El prototipo funciona en loopback con datos ficticios. Publicar la API o usar datos personales requeriría cerrar el P0 de seguridad descrito en 2D mediante autenticación, autorización y una política de protección y retención de datos. El contexto del MVP actual excluye ese uso. [Alcance y seguridad](../docs/01_PROBLEMA_OBJETIVOS_Y_MVP.md) · [Auditoría 2D](../docs/19_AUDITORIA_ACADEMICA_2D.md)
