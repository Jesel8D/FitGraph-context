# 00 · Dictamen actualizado de FitGraph 3.0

**22 de noviembre de 2026, Ciudad de México. Demostración local aprobada con observaciones. Entrega académica no aprobada para cierre.**

Una instalación limpia a partir de los cuatro clones permitió registrar un entrenamiento ficticio en Chrome, verificar PostgreSQL y MongoDB con el mismo UUID, seguir la planificación en Neo4j y volver a abrir el detalle tras recargar la interfaz. La suite de integración original sigue fallando en un clon limpio y quedan por cerrar el cartel, el paquete final y el acceso de evaluación. [Evidencia y comandos](01_PRUEBAS_REALES.md) · [Integridad](02_INTEGRIDAD_ENTIDADES_RELACIONES.md) · [Cierre académico](03_PENDIENTES_DE_ENTREGA.md)

## Alcance y antecedente Windows

Se revisaron los cuatro `AGENTS.md` y la copia de instrucciones raíz, README, documentación de contexto, material de estudio, modelos, contratos, scripts, pruebas y fuentes académicas disponibles. Los cuatro informes Windows de `auditoria_entrega/` y los originales académicos citados en el contexto no están en este clon.

El resumen recibido de Windows informa 12 de 23 requisitos cumplidos, 2 P0, 6 P1 y 2 P2 con dictamen no aprobado. Sin los cuatro informes no fue posible identificar individualmente esos diez hallazgos, sus criterios ni su lista exacta de 23 requisitos. Esta matriz reconstruye la evaluación a partir del MVP, el contrato y los entregables versionados. La limitación explícita de Docker y el recorrido con los tres motores quedaron resueltos en Kubuntu. También quedó demostrada la carga del grafo desde los Cypher versionados, un P0 de reproducibilidad descrito por la auditoría 2D. El acceso e instalación desde la identidad del evaluador siguen abiertos. [Antecedente 2D versionado](../docs/19_AUDITORIA_ACADEMICA_2D.md)

## Requisitos funcionales del MVP

| ID | Requisito | Estado | Evidencia y límite |
|---|---|---|---|
| F01 | Crear y consultar usuario ficticio, UUID y mapeo válidos | **APROBADO** | Alta, lectura y edición por HTTP. Mapeo inexistente 404 y mapeo duplicado 409. |
| F02 | Consultar rutinas, sesiones y ejercicios programados | **APROBADO** | UI, API y consulta de grafo para `R001/S001`. |
| F03 | Consultar ejercicio y sus relaciones | **APROBADO** | `EX-01` mostró Pectoral en Chrome. Catálogo y relaciones en llamadas reales. |
| F04 | Registrar sesión y bitácora con fallo parcial visible | **APROBADO** | E2E 201, escritura en SQL/Mongo y fallo real Mongo o confirmación SQL inyectada con 503. |
| F05 | Consultar la bitácora y representar estado incompleto | **APROBADO CON OBSERVACIONES** | Bitácora E2E recuperada por su UUID. La semilla pendiente se lee con su estado y bitácora v1, sin operación para resolverla. |
| F06 | Combinar los tres motores en una vista | **APROBADO** | Historial y detalle tras recarga, con cruce directo del UUID y planificación. |
| F07 | Editar bitácora y controlar versión | **APROBADO CON OBSERVACIONES** | PUT real, v1→v2, reintento y versión obsoleta 409. La edición por interfaz sigue pendiente en este alcance. |
| F08 | Consultar disponibilidad individual de los motores | **APROBADO** | Health 200 y 503 con cada motor detenido por separado, vuelta a 200. |
| F09 | Exponer equipo faltante y distinguir no evaluable | **APROBADO CON OBSERVACIONES** | C-05 ejecutada sobre Neo4j con literales de semilla. Exposición y parámetros de usuario en API/UI pendientes. |
| F10 | Gestionar estados de sesión sin confirmar una escritura parcial | **APROBADO CON OBSERVACIONES** | Pendiente, confirmación y recuperación probadas. La baja lógica existe en SQL y carece de ruta API. Agotamiento de reintentos cubierto con dobles en unitarias. |

## Requisitos técnicos y límites

| Requisito | Estado | Evidencia y límite |
|---|---|---|
| Instalación reproducible desde clones y tres motores | **APROBADO CON OBSERVACIONES** | Carga limpia desde Git y lockfiles, tres volúmenes de datos propios y Neo4j 37/60/14. Falta ensayo con permisos del evaluador y una suite independiente de datos históricos. |
| Configuración externa, separación y consultas parametrizadas | **APROBADO** | Tres repositorios de persistencia, API local y Vite, credenciales efímeras fuera de Git. |
| Integridad referencial, documental y de grafo | **APROBADO CON OBSERVACIONES** | Restricciones, pruebas negativas, auditoría del grafo y validación API verificadas. Vínculos intermotor y anomalías de fixtures en [02](02_INTEGRIDAD_ENTIDADES_RELACIONES.md). |
| Coordinación durable, idempotencia, recuperación y diagnóstico | **APROBADO CON OBSERVACIONES** | Repetición concurrente, caída Mongo, reintento post-fallo SQL y diagnóstico comprobados. Suite original con dependencia de UUID históricos. |
| Trazabilidad, evidencia y evaluación básica de rendimiento | **APROBADO CON OBSERVACIONES** | Comandos y resultados registrados, 48 solicitudes de lectura HTTP 200, muestra local secuencial. |
| Usabilidad y accesibilidad | **APROBADO CON OBSERVACIONES** | Navegación real y 11 pruebas simuladas, incluidas anchuras móviles. Accesibilidad formal **NO VERIFICADA**. |
| Revisión oficial de requisitos y fechas | **NO VERIFICADO** | Guías y plantilla originales ausentes, fechas disponibles en el plan local. |
| Cartel, PDF final, evidencias y acceso del evaluador | **PENDIENTE** | Material preparatorio disponible. Estado y criterios en [03](03_PENDIENTES_DE_ENTREGA.md). |
| Rendimiento bajo carga, escritura concurrente representativa y política de retención | **NO VERIFICADO** | La evidencia de rendimiento y los fallos cubren escenarios concretos. La política de retención de payload no está implementada. |
| Autenticación, autorización y tratamiento de datos personales reales | **FUERA DE ALCANCE** | Prototipo local ficticio. Si la entrega exige un servicio con acceso remoto o datos reales, esta limitación impide ese alcance. |
| Prescripción clínica, IA y recomendaciones médicas | **FUERA DE ALCANCE** | Exclusiones declaradas por el MVP. |

## Prioridades vigentes

- **P0 académico** · Cartel PDF y entrega del cartel sin verificar. Paquete final PDF, revisión contra la guía y acceso reproducible del evaluador pendientes. Son bloqueantes de sus respectivas entregas.
- **P1 técnico** · Suite de integración original roja por fixtures históricos. Semilla SQL pendiente sin operación durable y fixture Mongo huérfano con ID de ejercicio inexistente. La aceptación de sustituciones fuera del plan es parte del contrato actual y debe explicitarse en la entrega.
- **P1 académico** · Revisión de cardinalidades y alcance de CRUD, comprobación de vínculos y fuentes, selección de evidencias y ensayo de instalación para evaluación. Las mediciones y cobertura aplican a la muestra descrita.
- **P2** · Ampliar pruebas de accesibilidad, carga y fallos de escritura si el equipo dispone de tiempo y la guía los requiere. [Acciones y criterios](03_PENDIENTES_DE_ENTREGA.md)

## Estado Git y servicios

| Repositorio | Rama | HEAD y `origin/main` | Árbol de trabajo |
|---|---|---|---|
| FitGraph-backend | `main` | `45b7b18` | Limpio. |
| FitGraph-frontend | `main` | `da3781b` | Limpio. |
| FitGraph-database | `main` | `df102ee` | Limpio. |
| FitGraph-context | `main` | `4ddafcc` | Únicamente cuatro informes nuevos sin seguimiento en `auditoria_kubuntu/`. |

`git ls-remote origin refs/heads/main` devolvió las mismas revisiones con la identidad de este entorno. No hubo modificaciones a archivos rastreados, commits ni pushes. La API, Vite y los tres motores quedaron activos en loopback. Se conservaron los datos ficticios y los volúmenes de auditoría. Las pruebas que detuvieron y reiniciaron motores se limitaron al proyecto aislado.
