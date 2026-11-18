# Bitácora de avances

## 18/11/2026 — primera etapa

- Solicitud: documentación y preparación sin implementación de segunda etapa, commits ni pushes.
- Inspección: `Get-Location`, `Get-ChildItem -Force -Recurse`, `rg --files` y, para cada carpeta, `git status --short --branch`, `git branch -avv`, `git remote -v`, `git ls-files`. Resultado: cuatro carpetas vacías, sin repositorios Git; `PLAN_CODEX.md` no localizado en proyecto ni Descargas. Sin ramas, remotos o archivos versionados verificables.
- Fuentes: lectura UTF-8 del documento adjunto y JSON en Descargas; extracción de texto con `pdfplumber` para guía y plantilla; guía de póster escaneada sin texto extraíble, renderizada con `pypdfium2` y leída visualmente en sus dos páginas. Las fechas proceden del plan adjunto, no se verificaron en los PDF.
- Conservación: `.gitignore` creado antes de copiar fuentes al directorio local excluido. Se recuperaron 18 archivos embebidos de Neo4j en `fuentes-locales/neo4j-2.2-extraido-json/`, comparando SHA-256 de bytes UTF-8 contra el manifiesto JSON: 18 coincidencias. No se encontró el ZIP en las ubicaciones revisadas. No se ejecutaron scripts ni consultas, ni se conectó a motores o modificaron servicios/volúmenes.
- Resultado: documentos `docs/00`–`11`, ADR, instrucciones compartidas y README/AGENTS de componentes creados. La arquitectura y contratos están propuestos; la implementación integrada está pendiente.
- Verificación final mediante Python: 23 archivos Markdown de trabajo revisados, ningún enlace Markdown local roto; las dos copias del AGENTS raíz son idénticas; los 18 archivos históricos recuperados mantienen hashes coincidentes. Se repitió `git status --short --branch` en las cuatro carpetas: todas respondieron `fatal: not a git repository`. El `.gitignore` está preparado, pero su efecto Git se comprobará al recuperar o crear el repositorio.
- Siguiente: revisar esta documentación, localizar repositorios/remotos e instancia Neo4j, decidir mapeo de IDs y confirmar segunda etapa antes de implementarla.

Comprobaciones posteriores y resultados deben añadirse aquí con evidencia real. Véase [registro](11_EVIDENCIAS.md).

## 18/11/2026 — etapa 2A

- Se leyeron los AGENTS de raíz y componentes, el README y documentos de estado, arquitectura, propiedad, contratos, plan y decisiones. Se conservaron los archivos locales previos.
- `gh api repos/Jesel8D/<repo>` confirmó cuatro repositorios privados accesibles, `default_branch=main` y tamaño 0. `git ls-remote --symref` devolvió éxito sin referencias; `git ls-remote --exit-code` devolvió 2 por ausencia de referencias. Se ejecutó `git init -b main` y `git remote add origin` en cada carpeta. Sin commits, staging ni pushes.
- Se añadieron `FitGraph-database/postgres/001_schema.sql` a `004_pruebas.sql`, `mongodb/001_crear_coleccion.js` a `004_pruebas.js`, `tests/contratos_estaticos.cjs`, `.env.example`, `.gitignore` y `compose.integrado.yaml`. Se actualizaron diseño, plan, entregables e instrucciones. Neo4j histórico y fuentes originales permanecen sin cambios.
- `docker version` y `docker info` detectaron CLI pero no conexión al daemon; `docker compose version` informó v5.7.0. Sin `psql` ni `mongosh` detectados. No se iniciaron motores ni ejecutaron scripts SQL/Mongo; sus pruebas siguen NO PROBADAS.
- `docker compose --env-file .env.example -f compose.integrado.yaml config --quiet` terminó 0; `config --services` listó mongodb, neo4j y postgres. `node --check` terminó 0 para los cuatro scripts Mongo. `node tests/contratos_estaticos.cjs` falló inicialmente por reutilizar el mismo contexto del arnés; corregido, terminó 0 para configuración declarada y coherencia básica de semillas. No demuestra funcionamiento de los motores.
- `git check-ignore -v` confirmó que `.env` y el JSON de fuentes locales están excluidos. La prueba de enlaces Markdown no encontró enlaces locales rotos. Resultados y tareas pendientes en [plan de pruebas](07_PLAN_PRUEBAS.md).
- Siguiente: con motor Docker disponible, revisar aislamiento y puertos, iniciar entorno nuevo y ejecutar pruebas documentadas; verificar grafo histórico y después implementar API y reconciliación con autorización para esa etapa.

## 18/11/2026 — etapa 2A.5

- Se leyeron instrucciones, documentación técnica, README de database y estado/ramas/remotos de los cuatro repositorios. Se conservaron los archivos no seguidos y no se prepararon ni publicaron cambios.
- `docker version` y `docker info` devolvieron código 1: canalización `dockerDesktopLinuxEngine` inaccesible. Compose v5.7.0; `config --quiet` con `.env.example` terminó 0. No existe `.env` privado. `Get-NetTCPConnection -State Listen` enumeró 35 sockets y ninguno usa 55432, 57017, 57474 o 57687 durante la consulta.
- Inspección de `config --format json` sin mostrar valores: proyecto, imágenes, puertos y nombres previstos de volúmenes documentados en [validación 2A.5](12_VALIDACION_PERSISTENCIA_2A5.md); no se verificó su existencia real. Una primera inspección mediante Python falló por comillas y se repitió correctamente con PowerShell.
- `node --check` pasó para cuatro scripts Mongo y `node tests/contratos_estaticos.cjs` pasó; no ejecutan los motores. Se cotejaron los 18 SHA-256 recuperados contra el manifiesto JSON y se inspeccionaron Cypher, IDs, restricciones y relaciones. Ambos Compose declaran la misma versión Neo4j, sin prueba de compatibilidad real. La semilla histórica usa `SET` y puede modificar nodos existentes.
- Se identificó que `mongodb/004_pruebas.js` borra los documentos que crea: no ejecutarlo bajo la prohibición vigente de borrar datos. La semilla SQL no crea operación durable; la semilla Mongo omite documentos existentes sin comparar contenido. Se documentaron condiciones de carga aislada y pasos futuros, sin ejecutar carga, consultas ni pruebas de los motores.
- Inspección adicional: las seis variables requeridas por Compose aparecen en `.env.example`; la cadena histórica U001 → R001 → S001 → EP-01 → EX-01 aparece en la semilla como texto. Ningún enlace Markdown local roto; Git sigue en `main` sin commits, archivos preparados ni pushes en los cuatro repositorios.

## 18/11/2026 — reanudación 2A.5

- Docker Engine 29.9.3 y contexto `desktop-linux` disponibles; revisión de puertos, contenedores y volúmenes detectó recursos de otro proyecto pero ninguno de `fitgraph3-local`. Se creó `.env` privado ignorado con contraseñas aleatorias; `compose config --quiet` y `up -d` terminaron 0. Se comprobó que las tres bases del proyecto aislado estaban vacías. Otros proyectos y volúmenes históricos no se tocaron.
- Se adaptó `mongodb/004_pruebas.js` para conservar documentos ficticios y se añadió `postgres/005_pruebas_crud.sql`. SQL: esquema, semilla, pruebas de integridad y CRUD/rollback exit 0. Mongo: colección, semilla y dos ejecuciones de pruebas exit 0; dos bitácoras ficticias de prueba se conservan sin sesión SQL.
- Neo4j: preflight 0/0/0; esquema y semilla 2.2 exit 0; resultado real 37 nodos, 60 relaciones, 10 etiquetas, 12 tipos y 14 restricciones. C-01–C-05 ejecutadas. La auditoría histórica RI-04 reportó siete falsos positivos por agrupación; se conservó el original y se creó una copia corregida, ejecutada sin filas de infracción. La prueba de duplicado U001 falló como esperado y luego se confirmó que los conteos no cambiaron.
- Resultados, comandos, versiones, evidencia y límites en [resultados 2A.5](13_RESULTADOS_PERSISTENCIA_2A5.md). SQL registra sesión semilla pendiente sin operación; la coordinación entre motores aún no existe. No se borraron datos persistentes ni volúmenes, ni se hicieron commits o pushes.

## 18/11/2026 — etapa 2B

- Leídos AGENTS, contratos, arquitectura, esquemas y resultados; estado Git inspeccionado. `npm.ps1` fue bloqueado por la política PowerShell; se utilizó `npm.cmd`, sin cambiar la política del sistema. Se creó `.env` backend ignorado, copiando valores desde el `.env` privado de database sin mostrarlos.
- Implementada API Node/JavaScript/Express con drivers oficiales, repositorios, validaciones, rutas, controladores, manejo de errores, idempotencia, operación durable SQL, control de versión, reintentos limitados, recuperación al arrancar y diagnóstico de conciliación.
- `npm.cmd test` pasó 6 pruebas unitarias; `npm.cmd run test:integration` pasó pruebas del flujo real, idempotencia, versión obsoleta, fallo SQL inyectado después de Mongo y caída real del contenedor Mongo aislado con recuperación en proceso nuevo. `npm.cmd audit --omit=dev --audit-level=high`: 0 vulnerabilidades. No se eliminó ningún dato o volumen; los registros ficticios generados se conservan.
- Los dos documentos huérfanos previos se mantuvieron y la sesión semilla pendiente sin operación se reporta como anomalía; no se repararon automáticamente. Resultados y límites en [etapa 2B](14_RESULTADOS_BACKEND_2B.md). Próximo paso: frontend, seguridad, política de payload y pruebas de rendimiento.

## 18/11/2026 — frontend 2C y validación 2C.1 en curso

- Se creó interfaz React/TypeScript/Vite con seis módulos y proxy local; `GET /rutinas` se amplió compatiblemente con `propietario_id` y la prueba unitaria backend pasó. La compilación pasó usando `@rollup/wasm-node` por bloqueo del módulo nativo de Rollup por Control de aplicaciones de Windows.
- Playwright utiliza Chrome local. La primera corrida real falló cuando Docker dejó de responder y la API devolvió 503. Se separaron suites Vitest/Playwright; pasaron 5 unitarias y 9 comprobaciones visuales con respuestas simuladas. Se corrigieron preservación de idempotencia, confirmación durante refresco y selección de rutinas sin propietario. No hay capturas de evidencia real todavía.
- El recorrido E2E está preparado y crea un registro ficticio sin eliminar datos, pero permanece bloqueado hasta que Docker y sus contenedores estén disponibles. [Informe y próximos pasos](15_RESULTADOS_FRONTEND_2C1.md).

## 18/11/2026 — cierre 2C.1

- Docker Engine 29.9.3 recuperado por el usuario; contenedores `fitgraph3-local` existentes activos, PostgreSQL saludable. `pg_isready`/`SELECT 1`, ping Mongo y `RETURN 1` Neo4j respondieron correctamente. Se iniciaron API y Vite en localhost; health 200 con tres motores y proxy R001/U001 verificados.
- `npm.cmd test`: frontend 5/5 y backend 7/7; `npm.cmd run build`: correcto. La primera corrida real de Playwright falló por selector ambiguo antes de escribir; selector corregido. `npm.cmd run test:e2e` pasó 10/10: un recorrido real y nueve pruebas con respuestas simuladas. Se repitió solo el recorrido real para una captura del formulario sin desplazamiento; pasó 1/1.
- Dos sesiones ficticias se conservaron. Para `02566072-2c03-4b19-a848-1207e6d89fac`, SQL confirmó estado y operación, Mongo documento único y serie, y Neo4j ruta U001/S001/EX-01. Se guardaron ocho capturas y respuesta sanitizada en carpeta local ignorada; rutas y límites en [resultados 2C.1](15_RESULTADOS_FRONTEND_2C1.md).
- No se borraron datos, volúmenes ni se recrearon contenedores; no hubo commits ni pushes. Póster, pruebas de rendimiento y seguridad siguen pendientes.

## 18/11/2026 — etapa 2C.2

- Auditoría en Chromium de seis pantallas reales: prioridad a navegación móvil parcialmente oculta, botón flotante superpuesto, indicadores técnicos y legibilidad. Se inspeccionaron instrucciones y estado Git antes de editar.
- Refinamiento de layout, tokens, controles, validaciones junto a campos, foco, movimiento reducido y mensajes; se preservaron el flujo de idempotencia y la API. El formulario diferencia envío, pendiente y confirmación.
- `npm.cmd run build` y `npm.cmd test` frontend: aprobados, 5 unitarias. Backend `npm.cmd test`: 7 aprobadas. `npm.cmd run test:e2e`: 12 aprobadas, una real y 11 simuladas. Se recorrieron las seis pantallas reales a 320, 390, 768 y 1440 px sin desbordamiento horizontal global.
- Se conservaron dos sesiones ficticias nuevas; la primera se comprobó directamente en SQL, Mongo y Neo4j. Una consulta inicial a una tabla SQL mal nombrada falló sin escribir; la consulta corregida pasó. Ocho capturas nuevas y dos responsive se guardaron separadas de 2C.1. Véase [informe 2C.2](16_RESULTADOS_UI_UX_2C2.md). No se borraron datos ni volúmenes, ni se hicieron commits o pushes.

## 18/11/2026 — auditoría académica 2D

- Revisados los tres PDF originales, las instrucciones, repositorios, esquemas, código e informes. Se completaron matriz de ocho entregables, índice, diccionario de modelos, catálogo, comparativa tecnológica, inventario de seguridad y texto de póster. Se corrigieron afirmaciones desactualizadas sin cambiar la arquitectura ni el código funcional.
- Con servicios existentes activos, Compose `config --quiet`, prueba estática, compilación, 5 unitarias frontend, 7 backend y 12 Playwright pasaron; una de estas últimas fue E2E real posterior al último ajuste de 2C.2 y las otras 11 usaron respuestas simuladas. La sesión ficticia creada se verificó por lectura en los tres motores y se conservó. La prueba 2B que detiene Mongo no se repitió.
- Se realizó medición local de solo lectura con 2 calentamientos y 10 muestras secuenciales en cuatro rutas; método, datos y límites en [informe 2D](19_AUDITORIA_ACADEMICA_2D.md). Se revisaron remotos privados, ignorados y patrones limitados de secretos; se reforzaron `.gitignore` para certificados y bases locales.
- Pendientes principales: distribuir fuentes del grafo de forma autorizada y reproducible, acceso a una versión de repositorios, revisión de seguridad y de equipo, instalación limpia independiente, autores/afiliaciones y preparación y envío del póster. No se hicieron commits, pushes ni borrados de datos o volúmenes.

## 18/11/2026 — preparación de respaldo G1

- Se revisó la auditoría multiproyecto y el estado de los repositorios. Los cuatro FitGraph siguen sin commits. Se preparó una [copia saneada de la auditoría](21_AUDITORIA_GIT_SANEADA.md) y un [manifiesto de 24 evidencias](22_MANIFIESTO_EVIDENCIAS_G1.md), sin publicar ni mover los originales.
- Dieciocho archivos históricos recuperados coinciden con los SHA-256 del JSON; la entrada vacía `.gitkeep` no estaba recuperada. Se copiaron diez archivos Cypher a `database/neo4j/modelo-2.2/` y se verificaron sus hashes; no se copiaron las credenciales ni se ejecutaron cargas. Se documentaron el falso positivo RI-04, la prueba negativa con `CREATE` y el riesgo de `MERGE`/`SET` sobre datos existentes.
- Se prepararon manifiestos explícitos de candidatos y hashes, fuera de los repositorios, y se comprobó su selección con `git add --dry-run` sin cambios en los índices. En VulnTrack se inventariaron los 16 archivos del paquete RC1; los 15 enumerados por su `SHA256SUMS.txt` coincidieron. Los ZIP de LawWare se inspeccionaron solo por metadatos y permanecen privados.
- Plan, ramas, riesgos y comandos futuros en `PLAN_RESPALDO_GITHUB_MULTIPROYECTO.md`, en el directorio padre local. Ningún commit, push, PR o respaldo externo se efectuó; revisión de privacidad, destino cifrado y autorización siguen pendientes.
