# Póster ETEIA — planificación

Entrega prevista: 25/11/2026, 23:59, según plan adjunto; confirmar con organización. El póster se deriva de los entregables y evidencias del proyecto, no es otro proyecto. Estado: textos y recursos preliminares preparados; maquetación, revisión y envío pendientes.

Título tentativo: **FitGraph: consulta y registro de entrenamiento vinculados a rutinas**. Ajustar a lo efectivamente implementado y verificado, sin prometer resultados no medidos.

La guía oficial establece: título; autores; afiliaciones; resumen; introducción; planteamiento del problema; justificación; metodología; resultados; conclusiones; referencias IEEE. La plantilla disponible presenta esos bloques salvo que conclusiones no aparece como encabezado visible: prevalece la estructura obligatoria de la guía; incluir conclusiones. Autores, programa y afiliaciones pendientes de confirmar. Formato recomendado A1 vertical (60 × 90 cm), salvo indicación distinta de la organización; entrega PDF. Usar bloques legibles, figuras con leyendas y procedencia; el texto explicativo continúa debajo de las figuras.

Las [ocho capturas auténticas del recorrido integrado](15_RESULTADOS_FRONTEND_2C1.md) ya están disponibles localmente para seleccionar y revisar antes de compartir. Pendientes para el póster: diagrama de arquitectura claramente rotulado propuesta/implementación; esquema del modelo; captura real de Neo4j con consulta y contexto; y evidencia de fallo y recuperación si se incorpora. Evitar datos sensibles. Una captura aislada no prueba corrección ni integración. Declarar lo parcial y sus limitaciones, sin presentar semilla como datos reales.

Referencias candidatas en estilo IEEE (comprobar que se consulten y que respalden el texto antes de incluirlas):

[1] E. F. Codd, “A relational model of data for large shared data banks,” *Communications of the ACM*, vol. 13, no. 6, pp. 377–387, 1970, doi: 10.1145/362384.362685.

[2] PostgreSQL Global Development Group, “PostgreSQL documentation.” [En línea]. Disponible: https://www.postgresql.org/docs/.

[3] MongoDB, Inc., “MongoDB Manual.” [En línea]. Disponible: https://www.mongodb.com/docs/manual/.

[4] Neo4j, “Neo4j documentation.” [En línea]. Disponible: https://neo4j.com/docs/.

Añadir referencias de dominio pertinentes y comprobar que respalden las afirmaciones. Exposición de 5–7 minutos: problema y objetivo (1 min), modelos y arquitectura (2 min), flujo y evidencias (2–3 min), limitaciones y cierre (1 min), seguida de preguntas. El tiempo exacto se adaptará al material real.

## Material preparado para maquetación — 2D

La guía y la plantilla originales se revisaron el 18/11/2026; la guía exige las once secciones citadas arriba. El texto siguiente es un borrador verificable, no un póster terminado ni aprobado.

**Título propuesto:** FitGraph: registro de entrenamientos vinculado con rutinas y ejercicios.

**Autores y afiliaciones:** pendientes de confirmación por el equipo. No inferir nombres del entorno local ni de la plantilla.

**Resumen.** FitGraph aborda la necesidad de consultar una planificación de entrenamiento y conservar el detalle de sesiones realizadas en un mismo espacio. Se diseñó una aplicación web académica que integra información transaccional, bitácoras anidadas y relaciones entre rutinas y ejercicios mediante una API. En un entorno local con datos ficticios se verificaron el registro y la consulta integrada, así como casos específicos de idempotencia y recuperación. Los resultados corresponden a un prototipo sin autenticación ni validación clínica.

**Introducción.** Una planificación describe lo que se propone realizar, mientras que una bitácora registra lo que efectivamente se hizo. Mantener ese vínculo permite consultar el contexto de una sesión y sus series. El proyecto explora una solución académica con responsabilidades de datos diferenciadas; no se realizó un estudio de usuarios ni se cuantificaron beneficios frente a otras herramientas.

**Planteamiento del problema.** Una persona que sigue una rutina necesita identificar la sesión prevista y registrar ejercicios, repeticiones, carga y RIR. Si planificación y ejecución se consultan por separado, relacionarlas requiere trabajo adicional. El alcance implementado usa usuarios y entrenamientos ficticios de demostración.

**Justificación.** La separación entre el estado transaccional, el documento de entrenamiento y las relaciones deportivas permite representar estructuras distintas dentro del mismo caso de uso. El aporte demostrado es una lectura y un registro integrados en el prototipo; no se afirma una mejora de rendimiento o de resultados físicos.

**Metodología.** Se definieron problema y fuentes de verdad; se documentaron modelos y reglas; se prepararon datos ficticios en los tres motores; se implementaron API e interfaz; y se realizaron pruebas por motor, integración y navegador. PostgreSQL conserva usuario, sesión realizada y operación durable [1]; MongoDB, la bitácora [2]; Neo4j, las relaciones y la planificación [3]. La API valida referencias y coordina escrituras con reintento idempotente.

**Arquitectura.** Insertar el [diagrama vectorial editable](recursos/arquitectura-fitgraph.svg). Leyenda sugerida: «Arquitectura implementada para la demostración local; la API coordina los tres motores y no existe una transacción distribuida».

**Resultados.** En la verificación 2D se aprobaron la compilación, cinco unitarias frontend, siete backend y doce pruebas Playwright: una de recorrido real y once con respuestas simuladas. En el recorrido real una sesión con EX-01, 11 repeticiones, 23.5 kg y RIR 2 se consultó en historial; las comprobaciones individuales hallaron una operación SQL completada, una bitácora Mongo y la ruta planificada en Neo4j. En 2B se había probado una caída real de Mongo y la recuperación de una operación pendiente. [Procedimientos y límites](19_AUDITORIA_ACADEMICA_2D.md).

**Conclusiones.** La demostración local muestra que una aplicación puede combinar planificación de grafo, estado relacional y detalle documental para consultar un entrenamiento realizado. La coordinación detecta los fallos parciales probados y evita declarar éxito antes de confirmar el documento. La evidencia no demuestra idoneidad clínica, seguridad para datos personales ni comportamiento bajo carga.

**Limitaciones.** Sin autenticación/autorización, sin despliegue público, sin evaluación clínica y con medidas de rendimiento exploratorias en una sola máquina. El acceso a fuentes del grafo y la instalación limpia independiente siguen por resolver. La edición de bitácoras no está expuesta en la interfaz.

### Selección visual sugerida

1. [Arquitectura vectorial](recursos/arquitectura-fitgraph.svg): describe componentes; el diagrama por sí solo no prueba integración.
2. [Inicio 2C.2](../evidencias/2c2/Figura_01_Inicio.png): muestra el espacio del usuario demo.
3. [Registro 2C.2](../evidencias/2c2/Figura_05_Registro.png): entrada ficticia antes del envío.
4. [Detalle integrado 2C.2](../evidencias/2c2/Figura_08_Detalle_integrado.png): resultado de sesión realizada y planificación. Elegir entre este y [historial](../evidencias/2c2/Figura_07_Historial.png) según espacio.
5. Una tabla breve con los resultados reales de [2D](19_AUDITORIA_ACADEMICA_2D.md) y la caída Mongo de [2B](14_RESULTADOS_BACKEND_2B.md), con leyendas que distingan las pruebas simuladas. Evitar gráficas ilustrativas de rendimiento de la plantilla: no son resultados del proyecto.

Las capturas están en archivos locales ignorados y contienen nombres y UUID de prueba; revisar recortes, legibilidad y confidencialidad antes de compartir. Mantener cada figura en bloque con leyenda y texto debajo, según la guía.

### Referencias verificadas para el borrador

Las siguientes fuentes se consultaron el 18/11/2026 y respaldan las capacidades técnicas indicadas, no los resultados experimentales de FitGraph:

[1] PostgreSQL Global Development Group, “Constraints,” *PostgreSQL 16 Documentation*. [En línea]. Disponible: https://www.postgresql.org/docs/16/ddl-constraints.html. [Consultado: 18-nov-2026].

[2] MongoDB, “Schema Validation,” *MongoDB Database Manual*. [En línea]. Disponible: https://www.mongodb.com/docs/manual/core/schema-validation/. [Consultado: 18-nov-2026].

[3] Neo4j, “Queries,” *Cypher Manual*. [En línea]. Disponible: https://neo4j.com/docs/cypher-manual/current/queries/. [Consultado: 18-nov-2026].

**Repositorio y QR:** los cuatro remotos son privados y aún no contienen commits; no afirmar acceso público ni generar un QR hacia una URL sin acceso acordado y probado. Pendiente decidir un destino autorizado y comprobarlo desde el dispositivo del evaluador.
