# Estado actual — 18 de noviembre de 2026

## Preparación de respaldo G1

Se prepararon [copias Cypher verificadas](../../FitGraph-database/neo4j/modelo-2.2/README.md), un [inventario de evidencias](22_MANIFIESTO_EVIDENCIAS_G1.md) y una [auditoría Git saneada](21_AUDITORIA_GIT_SANEADA.md). Los originales siguen locales; existen [copias seleccionadas de evidencias](../evidencias/README.md) para el repositorio privado. La preparación G1 terminó sin commits ni pushes; consultar Git para el estado posterior. Aún no se ha verificado una instalación limpia independiente ni existe respaldo externo cifrado de las imágenes.

## Etapa 2D — auditoría de entrega

Los tres PDF oficiales se revisaron y se consolidaron [índice académico](../INDICE_ACADEMICO.md), [matriz de cumplimiento](02_TRAZABILIDAD_ENTREGABLES.md), [modelos](17_MODELOS_Y_DICCIONARIO.md), [catálogo](18_CATALOGO_OPERACIONES.md), inventario Git y material de póster. La verificación final pasó compilación, 5 unitarias frontend, 7 backend y 12 Playwright (una real y 11 simuladas); se hizo una medición pequeña de lectura. La [auditoría 2D](19_AUDITORIA_ACADEMICA_2D.md) registra condiciones y resultados. Preparado para revisión, **no entregado**: reproducibilidad del grafo sin fuentes locales, acceso a repositorios, seguridad, revisión de equipo y póster siguen pendientes.

## Etapa 2C.2 — refinamiento visual

La interfaz conserva las seis pantallas y el flujo real; se mejoraron navegación móvil, legibilidad, foco, validación y estados de envío, retirando indicadores técnicos decorativos. Compilación, 5 unitarias frontend, 7 backend y 12 pruebas Playwright pasaron: una real y 11 con respuestas simuladas. Existen ocho capturas nuevas separadas de 2C.1. Véase [auditoría, pruebas y límites](16_RESULTADOS_UI_UX_2C2.md). Etapa cerrada para demostración académica local; seguridad, accesibilidad formal, rendimiento y entrega siguen pendientes.

## Etapas 2C y 2C.1 — frontend verificado

React/TypeScript/Vite implementado en [frontend](../../FitGraph-frontend/README.md) con seis pantallas y proxy hacia API. Compilación, unitarias, nueve pruebas de estados simulados y recorrido E2E real aprobaron. Se verificó la sesión ficticia creada en PostgreSQL/MongoDB y su planificación en Neo4j; existen ocho capturas auténticas locales. Etapa 2C.1 cerrada para alcance académico local; detalles y límites en [resultados 2C.1](15_RESULTADOS_FRONTEND_2C1.md).

## Etapa 2B — backend integrado

API Node.js/Express y drivers `pg`, `mongodb` y `neo4j-driver` implementados en [backend](../../FitGraph-backend/README.md). En `fitgraph3-local` se probó creación y consulta de entrenamiento a través de los tres motores, idempotencia concurrente, edición con versión, caída real de MongoDB, recuperación al iniciar un proceso nuevo y fallo SQL inyectado posterior a escritura Mongo. Los datos ficticios de prueba se conservaron. Detalles y límites en [resultados 2B](14_RESULTADOS_BACKEND_2B.md). No hay autenticación; los datos huérfanos anteriores no se modificaron.

## Etapa 2A.5 — resultados en su momento

Se inició `fitgraph3-local` con volúmenes nuevos, se cargaron PostgreSQL, MongoDB y el grafo histórico en Neo4j aislado y se ejecutaron pruebas por motor. Neo4j nuevo: 37 nodos, 60 relaciones, 10 etiquetas, 12 relaciones y 14 restricciones; C-01 a C-05 ejecutadas. La auditoría histórica produjo falsos positivos RI-04 y una copia corregida no reportó infracciones para las comprobaciones incluidas. PostgreSQL y MongoDB pasaron los casos descritos en [resultados 2A.5](13_RESULTADOS_PERSISTENCIA_2A5.md). Entonces no existía backend; el estado actual de 2B figura arriba.

## Etapa 2A.5 — bloqueo anterior ya resuelto

En la primera tentativa Docker Engine estaba inaccesible y no se ejecutaron pruebas; detalles históricos en [validación previa](12_VALIDACION_PERSISTENCIA_2A5.md). El bloqueo se resolvió en la reanudación documentada arriba.

## Etapa 2A — actualización posterior

En 2A los cuatro remotos privados `Jesel8D/FitGraph-context`, `FitGraph-database`, `FitGraph-backend` y `FitGraph-frontend` eran accesibles y estaban vacíos; se inicializó Git local en `main` y se configuró `origin`. Esa observación es histórica: comprobar las referencias remotas y el estado de cada repositorio para conocer su situación actual.

En etapa 2A se añadieron archivos de esquema, semilla, CRUD y pruebas para PostgreSQL y MongoDB, y Compose aislado en [database](../../FitGraph-database/README.md). En aquel momento no se ejecutaron los motores; el estado actual figura arriba. La semilla es ficticia y no confirma por sí sola integridad entre motores. Neo4j histórico no se tocó.

## Observado en esta máquina

Al inicio de la primera etapa las cuatro carpetas hermanas estaban vacías, incluso de archivos ocultos. `git status`, `git branch`, `git remote` y `git ls-files` devolvieron «not a git repository» en cada una. No había README, scripts Neo4j ni `PLAN_CODEX.md` en el árbol ni en Descargas. Se utilizó como plan el archivo adjunto `FitGraph_Instrucciones_Codex_2026-11-18.md`. La segunda etapa 2A se autorizó después.

En Descargas se encontraron el JSON histórico y tres PDF académicos; se copiaron a `../fuentes-locales/` (ignorado). El ZIP histórico Neo4j no se encontró en las ubicaciones inspeccionadas. Se recuperaron 18 archivos embebidos en el JSON en `fuentes-locales/neo4j-2.2-extraido-json/`: los SHA-256 de sus bytes UTF-8 coinciden con el manifiesto del JSON. Es una recuperación fiel al JSON, no una validación independiente del ZIP original. Los scripts se ejecutaron posteriormente en la instancia aislada 2A.5; siguen en fuentes locales y no se ha inspeccionado ni modificado la instancia histórica.

## Histórico: fuente JSON exportada 18/11, con resultados hasta 12/11

FitGraph 1.0 inició con usuarios, objetivos, rutinas, ejercicios, músculos, equipamiento y entrenador. La especificación de producto 0.1 reunió 49 RF, 17 reglas de negocio y 15 RNF; su visión amplia y auditorías son antecedentes, no alcance implementado. Las revisiones llevaron al modelo académico 2.1 y al prototipo 2.2 con `EjercicioProgramado` y `EntornoEntrenamiento`, diferenciando catálogo y ocurrencia, y planificación de ejecución. El documento histórico advierte discrepancias, incluida una tabla de 15 relaciones frente a un resumen que dice 16 para la especificación original.

Para 2.2 el JSON reporta Neo4j Community en Kubuntu/Ubuntu, Docker Compose y datos ficticios; se reportaron 37 nodos, 60 relaciones, 10 etiquetas, 12 tipos de relación y 14 restricciones de unicidad, con Browser visualizado. Son observaciones históricas, no verificaciones de este entorno. Se prepararon C-01 a C-05, pero el JSON no aporta sus resultados ejecutados; auditoría y prueba negativa de unicidad también estaban pendientes. Había 16 reglas de integridad documentadas, no todas impuestas nativamente. El JSON menciona 36 nodos visibles en el grafo conectado de 37 totales; la identidad del nodo aislado era una hipótesis pendiente.

El prototipo no incluía aplicación web, API integrada de escritura, PostgreSQL, MongoDB ni registro real de entrenamiento. Tampoco hay pruebas de validación clínica. Los archivos nuevos de persistencia no prueban que la integración funcione.

## Modelo histórico

Etiquetas: Usuario, Objetivo, Ejercicio, GrupoMuscular, PatronMovimiento, Equipamiento, EntornoEntrenamiento, Rutina, Sesion y EjercicioProgramado. Relaciones: TIENE_OBJETIVO, TIENE_ENTORNO, DISPONE_DE, POSEE_RUTINA, CONTIENE_SESION, SE_REALIZA_EN, PROGRAMA, REFERENCIA, TRABAJA, SIGUE_PATRON, REQUIERE y CONTRIBUYE_A. Una sesión del grafo es planificación, no prueba de ejecución. Equipos REQUIERE son conjuntamente necesarios; alternativas son candidatas, no equivalencias automáticas. Las cardinalidades son reglas lógicas, no garantías generales de Neo4j Community.

## Límites y fuentes

El JSON preserva historia y fuentes embebidas, no una transcripción completa. Guía final: `fuentes-locales/Guia_Proyecto_Final_Bases_Datos.pdf`; guía y plantilla de póster en la misma carpeta. La guía exige una sola solución y ocho entregables; el póster se basa en sus evidencias. Las fechas 25/11 23:59 para póster y 27/11 para proyecto provienen del plan adjunto, no de una fecha localizada en los PDF. Faltan ubicación verificable de la instancia histórica, acceso a sus credenciales y capturas originales. Véanse [decisiones](09_DECISIONES_PENDIENTES.md) y [evidencias](11_EVIDENCIAS.md).
