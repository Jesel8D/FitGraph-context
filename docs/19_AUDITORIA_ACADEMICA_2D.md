# Auditoría académica y verificación final — 2D

Fecha: 18/11/2026. La [matriz de cumplimiento](02_TRAZABILIDAD_ENTREGABLES.md) desglosa los ocho entregables con evidencia y prioridad; este informe registra el procedimiento y sus límites. El proyecto está **preparado para revisión académica**, no se ha entregado ni se ha demostrado instalación limpia por terceros.

## Fuentes y revisión

Se consultaron los tres archivos originales locales en `fuentes-locales/`: `Guia_Proyecto_Final_Bases_Datos.pdf` (15 páginas, secciones 7, 9–11), `INSTRUCCIONES POSTER.pdf` (2 páginas escaneadas revisadas visualmente) y `Plantilla póster.pdf` (1 página revisada). La guía exige ocho entregables, integración, pruebas de errores y evaluación básica de rendimiento; la guía del póster exige conclusiones aunque la plantilla no presenta ese encabezado visible. La fecha límite del plan anterior no procede de esos PDF y debe confirmarse.

Se cotejaron READMEs, AGENTS, esquemas, código, informes 2A.5/2B/2C.1/2C.2 y estado Git. Se completaron [modelos](17_MODELOS_Y_DICCIONARIO.md), [catálogo](18_CATALOGO_OPERACIONES.md), comparativa tecnológica, índice y [material de póster](08_POSTER_ETEIA.md). Se corrigieron referencias obsoletas a backend/frontend futuros y a RPE inexistente en el contrato, sin cambiar el software o los esquemas.

## Comprobaciones ejecutadas en 2D

Entorno: Windows 10.0.26200 x64, Node 24.18.0, Docker Desktop Engine 29.9.3; PostgreSQL 16.16, MongoDB 7.0.48 y Neo4j 2026.10.2 según pruebas previas. Contenedores existentes del proyecto `fitgraph3-local` activos, PostgreSQL saludable y puertos publicados solo en `127.0.0.1`. La API y Vite ya estaban activos y se reutilizaron; no se reiniciaron ni alteraron contenedores o volúmenes.

| Comando / acción | Esperado | Observado |
|---|---|---|
| `docker info`, `docker ps` y `GET http://127.0.0.1:3000/health` | Motor y tres servicios disponibles | Engine respondió, tres contenedores activos, PostgreSQL saludable y health informó tres `disponible`. |
| `docker compose --env-file .env -f compose.integrado.yaml config --quiet` | Configuración sintácticamente válida | Exit 0; no prueba instalación limpia. |
| `node tests/contratos_estaticos.cjs` en database | Coherencia estática básica | Exit 0; no ejecuta los motores. |
| `npm.cmd run build` en frontend | Compilación TypeScript/Vite | Aprobada. |
| `npm.cmd test` en frontend / backend | Unitarias | 5/5 y 7/7 aprobadas respectivamente. |
| `npm.cmd run test:e2e` en frontend | Navegación, validación, estados y recorrido integrado | 12/12: **1 real y 11 con respuestas simuladas**; corrida real posterior al ajuste CSS final 2C.2. |
| Consultas de lectura en cada motor | Relación coherente de sesión ficticia | SQL: `72f840e8-18c3-493c-b143-fca325d90d9c`, `completada`, S001 y una operación completada. Mongo: una bitácora, EX-01 y serie 11 repeticiones / 23.5 kg / RIR 2. Neo4j: una ruta U001 → R001 → S001 → EX-01. |

El E2E navegó usuarios, rutinas y ejercicios, registró la sesión con clave de idempotencia, comprobó un único POST ante doble clic y consultó historial y detalle. Creó la sesión ficticia indicada y la conservó. Ocho capturas y [respuesta sanitizada](../evidencias/2d/respuesta_backend_sin_credenciales.json) de esta corrida están en `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/`, carpeta ignorada. La prueba de integración backend que detiene Mongo **no se repitió** en 2D para no alterar el servicio; el resultado de caída real pertenece a [2B](14_RESULTADOS_BACKEND_2B.md). Un primer intento de consultar metadatos GitHub con una expresión `jq` incorrecta falló; la consulta corregida se ejecutó con `ConvertFrom-Json`.

Evidencia visual de la corrida: [inicio](../evidencias/2d/Figura_01_Inicio.png), [registro](../evidencias/2d/Figura_05_Registro.png) y [detalle integrado](../evidencias/2d/Figura_08_Detalle_integrado.png). Los archivos son locales y requieren revisión antes de compartir.

## Medición básica de lectura

Comando: desde `FitGraph-context`, `node scripts/medir_lecturas_2d.cjs 72f840e8-18c3-493c-b143-fca325d90d9c`. Es solo lectura sobre la API `127.0.0.1:3000`: dos solicitudes de calentamiento y diez mediciones secuenciales por ruta, sin concurrencia, midiendo con `performance.now()` hasta leer el cuerpo completo. En el momento de la prueba SQL tenía 6 usuarios, 20 sesiones y 24 operaciones; cargas ficticias y otros procesos locales no controlados. Equipo: AMD Ryzen 7 5700X, 16 hilos lógicos, 32 GiB RAM, Windows y Node citados arriba. Todas las 48 solicitudes devolvieron 200.

| GET | Diez tiempos ordenados en ms | Mediana / máximo ms | Tamaño de respuesta |
|---|---|---|---|
| `/usuarios` | 2.61, 2.88, 3.05, 3.96, 5.43, 10.73, 12.06, 12.42, 13.51, 15.70 | 8.08 / 15.70 | 1053 bytes |
| `/ejercicios` | 6.39, 7.52, 13.96, 14.47, 14.48, 15.55, 15.72, 15.98, 16.01, 16.24 | 15.02 / 16.24 | 1091 bytes |
| `/rutinas` | 6.27, 7.86, 14.30, 14.40, 15.12, 15.28, 15.40, 15.86, 15.87, 15.95 | 15.20 / 15.95 | 326 bytes |
| `/sesiones-realizadas/{uuid}` integrado | 16.55, 28.79, 30.18, 30.20, 30.45, 30.65, 30.71, 31.54, 32.01, 32.04 | 30.55 / 32.04 | 2512 bytes |

Muestra exploratoria, no benchmark representativo: no mide escrituras, navegador, red remota, carga, concurrencia, percentiles estables ni cumplimiento de umbrales. No comparar motores ni afirmar escalabilidad a partir de ella.

## Hallazgos y prioridades

- **P0 — reproducibilidad:** al cierre de 2D los scripts completos del grafo estaban solo en `fuentes-locales/`, ignorados. En G1 se prepararon [copias verificadas](../../FitGraph-database/neo4j/modelo-2.2/README.md); falta comprobar instalación limpia por otra persona y el acceso del evaluador a las referencias remotas actuales.
- **P0 — seguridad:** ausencia de autenticación/autorización y payload SQL de reintento sin política de retención/cifrado. La demostración debe seguir local y con datos ficticios. Ver [inventario Git](20_INVENTARIO_GIT_SEGURIDAD.md).
- **P1 — académico:** validar modelos, cardinalidades lógicas, fuentes y comparación tecnológica con equipo; completar casos negativos faltantes y revisión formal de accesibilidad. La muestra de rendimiento es limitada.
- **P1 — póster:** confirmar autores, afiliaciones, fechas, modalidad y tamaño; preparar PDF, revisar fuentes y acceso de enlace/QR, ensayar y enviar. Las capturas son evidencia visual, no una prueba completa por sí solas.
- **P2 — mantenimiento:** aclarar gestión de dos huérfanos ficticios y sesión semilla pendiente, sin borrarlos; estudiar mejoras de recuperación, mediciones de escritura/concurrencia y política de retención.

No hubo commits, pushes, carga de semillas, borrados ni reinicialización de bases. No se modificó Neo4j histórico.
