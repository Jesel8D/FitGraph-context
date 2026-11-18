> Copia saneada para revisión de la auditoría de 18/11/2026. Las rutas de perfiles locales se sustituyeron por marcadores. Los estados Git son históricos y deben verificarse de nuevo; revisión humana pendiente antes de publicar. El original local se conserva sin cambios.

# Auditoría Git/GitHub: FitGraph, VulnTrack y LawWare

Fecha: 18/11/2026. Se inspeccionaron los árboles locales de Windows sin seguir enlaces de directorio; no se revisaron otras copias de WSL ni de otros equipos. Se ejecutó `git fetch --no-recurse-submodules origin` correctamente en los 12 repositorios principales. No se realizaron commits, pushes, cambios de rama, reset ni borrados. Las referencias remotas se comprobaron después del fetch; los cuatro remotos de FitGraph responden sin referencias.

**Criterio:** SINCRONIZADO significa árbol limpio y rama activa en 0/0 con su upstream; no garantiza el respaldo de archivos externos, ignorados o de otras ramas. PARCIAL indica que existe una base remota pero hay trabajo local no respaldado o no hay upstream. NO SINCRONIZADO indica ausencia de commits y de archivos versionados.

| Proyecto / repositorio | Rama local | Último commit local | Rama remota comparada / último commit | Adelante / detrás | Sin seguimiento | Modificados sin preparar | Preparados | Estado |
|---|---|---|---|---|---:|---:|---:|---|
| FitGraph / backend | `main` | Sin commit | Sin ramas ni commit remoto | No comparable | 20 | 0 | 0 | NO SINCRONIZADO |
| FitGraph / context | `main` | Sin commit | Sin ramas ni commit remoto | No comparable | 29 | 0 | 0 | NO SINCRONIZADO |
| FitGraph / database | `main` | Sin commit | Sin ramas ni commit remoto | No comparable | 16 | 0 | 0 | NO SINCRONIZADO |
| FitGraph / frontend | `main` | Sin commit | Sin ramas ni commit remoto | No comparable | 24 | 0 | 0 | NO SINCRONIZADO |
| VulnTrack / backend | `feat/v2-stabilization` | `fcabbe986f2a` | `origin/feat/v2-stabilization` / `fcabbe986f2a` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| VulnTrack / context | `docs/mvp-context-consolidation` | `caa7ef13b0e2` | `origin/docs/mvp-context-consolidation` / `caa7ef13b0e2` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| VulnTrack / database | `feat/v2-persistent-development-database` | `b377b5bd8013` | `origin/feat/v2-persistent-development-database` / `b377b5bd8013` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| VulnTrack / frontend | `feat/v2-registration-web` | `4514b6840b42` | `origin/feat/v2-registration-web` / `4514b6840b42` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| LawWare / backend | `feat/backend-foundation-auth` | `7a57a6c5b397` | `origin/main` / `7a57a6c5b397`; sin upstream | 0/0 vs. main | 71 | 4 | 0 | PARCIAL |
| LawWare / context | `main` | `ee38ad09cc25` | `origin/main` / `ee38ad09cc25` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| LawWare / database | `main` | `db02d7d5e86c` | `origin/main` / `db02d7d5e86c` | 0/0 | 0 | 0 | 0 | SINCRONIZADO, rama activa |
| LawWare / frontend | `feat/frontend-foundation-onboarding` | `552e21a485ea` | `origin/main` / `552e21a485ea`; sin upstream | 0/0 vs. main | 59 | 5 | 0 | PARCIAL |

Los hashes abreviados identifican los commits observados. En las dos ramas LawWare sin upstream, 0/0 es solo una comparación manual contra `origin/main`, no una configuración de seguimiento. No hay commits locales pendientes de push en las ramas comparadas. Los archivos no registrados o modificados no forman parte de esos commits y no están respaldados por el hecho de que el commit coincida.

## Ramas remotas relevantes de VulnTrack

El paquete local RC1 identifica un conjunto distinto del checkout activo. Tras el fetch se verificaron estas ramas en GitHub:

| Repositorio | Rama RC1 o compatible | Commit remoto | Diferencia del checkout activo |
|---|---|---|---|
| Backend | `release/v2-rc1-integration` | `4453ae0d9b25` | 0 commits exclusivos locales / 5 exclusivos remotos |
| Frontend | `release/v2-rc1-web` | `4674cbcd9f46` | 0 / 4 |
| Database | `feat/v2-security-verification-database` | `a562e638dfe5` | 0 / 1 |
| Context | `docs/mvp-context-consolidation` | `caa7ef13b0e2` | La rama activa coincide. |

Los commits RC1 están respaldados en GitHub, aunque las ramas activas locales de backend, frontend y database no los incluyen. No se cambiaron ni fusionaron ramas.

## Desarrollo y evidencia fuera de repositorios

- Las raíces de los tres proyectos no son repositorios. FitGraph tiene `AGENTS.md` y `.vscode/settings.json` fuera de sus cuatro repositorios; la copia canónica de instrucciones está en context. El propio presente informe tampoco está versionado.
- VulnTrack tiene `aceptacion-rc1/`, `fase1-seguridad/`, `fase2a-seguridad/`, `fase2b-seguridad/`, `fase2c-seguridad/`, `rc1/` y siete guías/informes Markdown en la raíz. Se compararon hashes Git de sus archivos con las puntas e historia alcanzable de las ramas remotas de los cuatro repositorios; una coincidencia de contenido en otra ruta no prueba que el paquete local sea reconstruible. Los resultados detallados figuran más abajo.
- El contexto de VulnTrack contempla una aplicación móvil y el informe RC1 la marca como no implementada. No se encontró un árbol móvil identificable en este directorio Windows; esto no descarta otro repositorio o una copia en otra máquina.
- LawWare conserva `_local/backups/`, `_local/imports/` y `_local/temporary/` fuera de los repositorios; incluyen ZIP, logs, fuentes y copias de validación. Pueden contener datos privados y requieren revisión individual y una política de respaldo, no publicación indiscriminada.
- En LawWare existen tres repositorios temporales `fuente_git`, sin remoto ni commits y con 36 archivos preparados cada uno. Por ruta y hash, los dos primeros coinciden en 35/36 archivos con `LawWare-database` `origin/main`, con diferencia en `.gitignore`; el tercero coincide en 36/36. Son simulaciones, no ramas publicables automáticamente.

## Seguridad y visibilidad

GitHub API informó que los cuatro remotos FitGraph son **privados** y que los ocho remotos de VulnTrack y LawWare ya son **públicos**. No se modificó la visibilidad. Una búsqueda limitada de claves privadas, patrones de tokens GitHub/OpenAI/AWS, JWT y coincidencias con valores seleccionados de archivos `.env` locales examinó 697 archivos seguidos o candidatos de hasta 8 MB, sin coincidencias en esos criterios. No se imprimieron valores. Los cuatro `.env`/`.env.local` detectados en las raíces de componentes están ignorados y no seguidos.

El análisis no cubre todas las clases de secretos, archivos mayores de 8 MB, imágenes, contenido de ZIP, copias fuera de repositorios ni toda la historia Git. No se detectaron `gitleaks` ni `trufflehog` en el entorno. Antes de publicar cualquier cambio, revisar manualmente `.env.example`, fixtures, evidencias y logs, y utilizar un escáner especializado. No publicar `.env`, secretos, respaldos, datos personales, dependencias ni compilaciones prescindibles.

## Acciones prioritarias

1. **FitGraph:** revisar y preservar los 89 archivos locales, el historial recuperado de Neo4j y las evidencias ignoradas; acordar cómo distribuir material depurado y reproducible. Preparar posteriormente el primer commit solo con autorización explícita.
2. **LawWare backend y frontend:** conservar y revisar las listas detalladas de código, pruebas, configuración y documentación sin seguimiento y las modificaciones, incluyendo `.env.example`; decidir la estrategia de ramas y upstream antes de una futura publicación.
3. **VulnTrack:** conservar las ramas activas y el conjunto RC1 ya publicado; decidir si se usarán worktrees o se integrarán las ramas remotas, sin cambiar ni fusionar automáticamente. Revisar qué archivos del paquete de aceptación y evidencias locales deben respaldarse tras depuración.
4. **Respaldos y privacidad:** revisar los ZIP y archivos de `_local/` sin subirlos; validar las capturas y los resultados antes de compartir. Confirmar acceso de las personas evaluadoras a los repositorios y artefactos necesarios.
5. **Reproducibilidad:** FitGraph depende de scripts Neo4j fuera de Git; LawWare frontend ignora `next-env.d.ts` aunque `tsconfig.json` lo incluye. Comprobar regeneración y una instalación limpia antes de considerarlos completos.

## Detalle exacto del estado y archivos

### FitGraph / FitGraph-backend

- Ubicación: `DOCUMENTOS\FitGraph\FitGraph-backend`.
- Remoto: https://github.com/Jesel8D/FitGraph-backend.git.
- Rama: `main`.
- Último commit local: `ninguno`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- Ninguna referencia anunciada; fetch de origin respondió con éxito.

**Sin seguimiento: 20**

- `.env.example`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `package-lock.json`
- `package.json`
- `src/app.js`
- `src/config.js`
- `src/controllers/api.js`
- `src/db.js`
- `src/errors.js`
- `src/repositories/graph.js`
- `src/repositories/mongo.js`
- `src/repositories/postgres.js`
- `src/server.js`
- `src/services/coordinator.js`
- `src/services/identity.js`
- `src/validators.js`
- `tests/integration/flow.test.js`
- `tests/unit/core.test.js`

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 1**

- `.env`

### FitGraph / FitGraph-context

- Ubicación: `DOCUMENTOS\FitGraph\FitGraph-context`.
- Remoto: https://github.com/Jesel8D/FitGraph-context.git.
- Rama: `main`.
- Último commit local: `ninguno`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- Ninguna referencia anunciada; fetch de origin respondió con éxito.

**Sin seguimiento: 29**

- `.gitignore`
- `AGENTS.md`
- `INDICE_ACADEMICO.md`
- `README.md`
- `adr/ADR-001-distribucion-de-datos.md`
- `docs/00_ESTADO_ACTUAL.md`
- `docs/01_PROBLEMA_OBJETIVOS_Y_MVP.md`
- `docs/02_TRAZABILIDAD_ENTREGABLES.md`
- `docs/03_ARQUITECTURA.md`
- `docs/04_PROPIEDAD_Y_CONSISTENCIA.md`
- `docs/05_CONTRATOS_API.md`
- `docs/06_PLAN_EJECUCION.md`
- `docs/07_PLAN_PRUEBAS.md`
- `docs/08_POSTER_ETEIA.md`
- `docs/09_DECISIONES_PENDIENTES.md`
- `docs/10_BITACORA_AVANCES.md`
- `docs/11_EVIDENCIAS.md`
- `docs/12_VALIDACION_PERSISTENCIA_2A5.md`
- `docs/13_RESULTADOS_PERSISTENCIA_2A5.md`
- `docs/14_RESULTADOS_BACKEND_2B.md`
- `docs/15_RESULTADOS_FRONTEND_2C1.md`
- `docs/16_RESULTADOS_UI_UX_2C2.md`
- `docs/17_MODELOS_Y_DICCIONARIO.md`
- `docs/18_CATALOGO_OPERACIONES.md`
- `docs/19_AUDITORIA_ACADEMICA_2D.md`
- `docs/20_INVENTARIO_GIT_SEGURIDAD.md`
- `docs/recursos/arquitectura-fitgraph.svg`
- `instrucciones/AGENTS-raiz.md`
- `scripts/medir_lecturas_2d.cjs`

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 74**

- `fuentes-locales/FitGraph_Contexto_Completo_2026-11-18.json`
- `fuentes-locales/FitGraph_Instrucciones_Codex_2026-11-18.md`
- `fuentes-locales/Guia_Proyecto_Final_Bases_Datos.pdf`
- `fuentes-locales/INSTRUCCIONES POSTER.pdf`
- `fuentes-locales/Plantilla póster.pdf`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-07-539Z-c685fa7a/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-07-539Z-c685fa7a/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-07-539Z-c685fa7a/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-07-539Z-c685fa7a/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_05_Registro.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_06_Confirmacion.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_07_Historial.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/Figura_08_Detalle_integrado.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-29-28-592Z-d3419d32/respuesta_backend_sin_credenciales.json`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_05_Registro.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_06_Confirmacion.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_07_Historial.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/Figura_08_Detalle_integrado.png`
- `fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/respuesta_backend_sin_credenciales.json`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_05_Registro.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_06_Confirmacion.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_07_Historial.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Figura_08_Detalle_integrado.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Responsive_390_Registro.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/Responsive_768_Registro.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-41-41-168Z-4cdd75c0/respuesta_backend_sin_credenciales.json`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_04_Ejercicios_ajustada.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_05_Registro.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_06_Confirmacion.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_07_Historial.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/Figura_08_Detalle_integrado.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/respuesta_backend_sin_credenciales.json`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_01_Inicio.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_02_Usuarios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_03_Rutinas.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_04_Ejercicios.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_05_Registro.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_06_Confirmacion.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_07_Historial.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/Figura_08_Detalle_integrado.png`
- `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/respuesta_backend_sin_credenciales.json`
- `fuentes-locales/neo4j-2.2-extraido-json/.env.example`
- `fuentes-locales/neo4j-2.2-extraido-json/GUION_PRESENTACION.md`
- `fuentes-locales/neo4j-2.2-extraido-json/INTEGRIDAD.md`
- `fuentes-locales/neo4j-2.2-extraido-json/README.md`
- `fuentes-locales/neo4j-2.2-extraido-json/compose.yaml`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/01_schema.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/02_datos_demo.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/03_auditoria.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/04_visualizar.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/05_prueba_unicidad_espera_error.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/consultas/C01_ejercicios_musculo_patron.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/consultas/C02_compatibles_usuario_entorno.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/consultas/C03_alternativas_candidatas.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/consultas/C04_rutina_sesiones_musculos.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/cypher/consultas/C05_faltantes_y_no_evaluable.cypher`
- `fuentes-locales/neo4j-2.2-extraido-json/scripts/iniciar.sh`
- `fuentes-locales/neo4j-2.2-extraido-json/scripts/run.sh`

### FitGraph / FitGraph-database

- Ubicación: `DOCUMENTOS\FitGraph\FitGraph-database`.
- Remoto: https://github.com/Jesel8D/FitGraph-database.git.
- Rama: `main`.
- Último commit local: `ninguno`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- Ninguna referencia anunciada; fetch de origin respondió con éxito.

**Sin seguimiento: 16**

- `.env.example`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `compose.integrado.yaml`
- `mongodb/001_crear_coleccion.js`
- `mongodb/002_semilla.js`
- `mongodb/003_crud.js`
- `mongodb/004_pruebas.js`
- `neo4j/03_auditoria_ri04_corregida.cypher`
- `postgres/001_schema.sql`
- `postgres/002_semilla.sql`
- `postgres/003_crud.sql`
- `postgres/004_pruebas.sql`
- `postgres/005_pruebas_crud.sql`
- `tests/contratos_estaticos.cjs`

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 1**

- `.env`

### FitGraph / FitGraph-frontend

- Ubicación: `DOCUMENTOS\FitGraph\FitGraph-frontend`.
- Remoto: https://github.com/Jesel8D/FitGraph-frontend.git.
- Rama: `main`.
- Último commit local: `ninguno`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- Ninguna referencia anunciada; fetch de origin respondió con éxito.

**Sin seguimiento: 24**

- `.gitignore`
- `AGENTS.md`
- `README.md`
- `index.html`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `public/favicon.svg`
- `src/App.tsx`
- `src/api.ts`
- `src/components/Layout.tsx`
- `src/components/UI.tsx`
- `src/hooks.ts`
- `src/main.tsx`
- `src/pages/Browse.tsx`
- `src/pages/Register.tsx`
- `src/styles.css`
- `src/test/api.test.ts`
- `src/test/setup.ts`
- `src/test/ui.test.tsx`
- `tests/e2e/real-flow.spec.ts`
- `tests/e2e/states.spec.ts`
- `tsconfig.json`
- `vite.config.ts`

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### VulnTrack / vuln-track-backend

- Ubicación: `DOCUMENTOS\VulnTrack\vuln-track-backend`.
- Remoto: https://github.com/Jesel8D/vuln-track-backend.git.
- Rama: `feat/v2-stabilization`.
- Último commit local: `fcabbe986f2a4d3dffb259edda0b7245e533ee91`.
- Upstream: `origin/feat/v2-stabilization`.

Ramas y últimos commits anunciados por el remoto:

- `feat/backend-v1-assets`: `2cb124d7cc41e22a62a305760826240f9208c257`.
- `feat/mvp-b-nvd-cve-backend`: `7126a161040062b6f0f992c65faf8db07d326464`.
- `feat/mvp-cpe-backend`: `2e12badb7a29d421c72c1faf1cf11de5383d0b1b`.
- `feat/v2-security-analysis-phase1`: `56c1274fdb4f48f7c2cb852c4975c8c0ec5bafff`.
- `feat/v2-security-analysis-phase2a`: `7198de7c986f6b86a0f2ac1a94d1d88b893b3a84`.
- `feat/v2-security-analysis-phase2b`: `7a158b895e750bef8b2b580339a43f863da046ac`.
- `feat/v2-security-egress-phase2c`: `f571ea8d0f943900b3ddde900d6f7011726e8f56`.
- `feat/v2-self-service-registration`: `5a34f6439881f40eb9aaa931ff5777b60b62e023`.
- `feat/v2-stabilization`: `fcabbe986f2a4d3dffb259edda0b7245e533ee91`.
- `main`: `b5e71f24ee10793a87b161a3aba3f1b3b19c6d07`.
- `release/v2-rc1-integration`: `4453ae0d9b25de361947113f7c61c1b4797385ab`.
- `rudi`: `c1feca473fe8c553f0eac26d71a8651aaa0f2f26`.
- `test/v2-api-collection`: `63315644121bb0074cd18f5d2da11720358caea0`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### VulnTrack / vuln-track-context

- Ubicación: `DOCUMENTOS\VulnTrack\vuln-track-context`.
- Remoto: https://github.com/Jesel8D/vuln-track-context.git.
- Rama: `docs/mvp-context-consolidation`.
- Último commit local: `caa7ef13b0e2b24848991e32b3c0ee3fc59139c7`.
- Upstream: `origin/docs/mvp-context-consolidation`.

Ramas y últimos commits anunciados por el remoto:

- `codex/decision-readiness`: `f7189656c477c8d33728b8ed8c7587b6b0ec8696`.
- `codex/implementation-master-plan`: `9a09af4e30ad09036a32c9c283ad48172dfdadad`.
- `dev/jesel`: `d481061e5ecb53b9a033086481add37f04d8c549`.
- `docs/mvp-context-consolidation`: `caa7ef13b0e2b24848991e32b3c0ee3fc59139c7`.
- `rudi`: `05195760ab8c08e6b74a3ad6ae01268a4e9d4386`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### VulnTrack / vuln-track-database

- Ubicación: `DOCUMENTOS\VulnTrack\vuln-track-database`.
- Remoto: https://github.com/Jesel8D/vuln-track-database.git.
- Rama: `feat/v2-persistent-development-database`.
- Último commit local: `b377b5bd8013cc2151f6a1681d168e1df0f5fe42`.
- Upstream: `origin/feat/v2-persistent-development-database`.

Ramas y últimos commits anunciados por el remoto:

- `audit/database-v2-security-validation`: `2c9723146e910aa51211958556961b4da7019ce3`.
- `feat/mvp-b-nvd-cve-database`: `e39dd357b28e33912ad062efc813244c62f3eb4b`.
- `feat/mvp-cpe-database`: `80db7fd411f49f648263f275b412384bc49f7ed8`.
- `feat/postgresql-database-v1`: `b493fd17e9290ca94fa085d49230073ed1837e1a`.
- `feat/v2-persistent-development-database`: `b377b5bd8013cc2151f6a1681d168e1df0f5fe42`.
- `feat/v2-registration-database`: `0cc4dfd719463fb15eb1689a0f46550d9f204a71`.
- `feat/v2-security-verification-database`: `a562e638dfe5b7e8d07eec0e8046e6998f8a2802`.
- `rudi`: `6fa928105d9157fbd78b66a17f8b86f9353857e0`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### VulnTrack / vuln-track-frontend

- Ubicación: `DOCUMENTOS\VulnTrack\vuln-track-frontend`.
- Remoto: https://github.com/Jesel8D/vuln-track-frontend.git.
- Rama: `feat/v2-registration-web`.
- Último commit local: `4514b6840b428152c1cd875c95e3e55ad81c4196`.
- Upstream: `origin/feat/v2-registration-web`.

Ramas y últimos commits anunciados por el remoto:

- `feat/frontend-mvp-b-cve`: `7ef0d451c7e92cda947115b5ace2970e424e6233`.
- `feat/frontend-web-v1`: `2643467864c54226043d43efa5859d38c332ab92`.
- `feat/v2-registration-web`: `4514b6840b428152c1cd875c95e3e55ad81c4196`.
- `feat/v2-security-analysis-web-phase1`: `e0f3abbf352b1c23db1654afed3071437b3f2e33`.
- `feat/v2-security-analysis-web-phase2a`: `1a0263a859ecdbf844887d27ae17c7c6fa903ed7`.
- `feat/v2-security-analysis-web-phase2b`: `0ab0f117651dd058cb2cb70d994999781e18e75f`.
- `release/v2-rc1-web`: `4674cbcd9f46ad0e9e587b0db630b9f51a990a86`.
- `rudi`: `6cbdb0bc7424635d8d594467b413c303f91aa75a`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### LawWare / LawWare-backend

- Ubicación: `DOCUMENTOS\LawWare\LawWare-backend`.
- Remoto: https://github.com/Jesel8D/LawWare-backend.git.
- Rama: `feat/backend-foundation-auth`.
- Último commit local: `7a57a6c5b39700c8466771a051699c6581e98ed7`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- `main`: `7a57a6c5b39700c8466771a051699c6581e98ed7`.

**Sin seguimiento: 71**

- `.github/workflows/ci.yml`
- `docs/api/CONTRATO_FULL_STACK_PROPUESTO.md`
- `docs/api/ENDPOINTS.md`
- `docs/architecture/ARQUITECTURA.md`
- `docs/architecture/PROPUESTAS_CRUZADAS.md`
- `docs/audit/COMPATIBILIDAD_VERTICAL_V21.md`
- `docs/audit/CONSOLIDACION_FULL_STACK.md`
- `docs/audit/CONSOLIDACION_VERTICAL_ACADEMICO.md`
- `docs/audit/DIAGNOSTICO_503_AUTH0.md`
- `docs/audit/DICTAMEN_MIGRACION_CANDIDATA.md`
- `docs/audit/INFORME_AUTH0_DESARROLLO.md`
- `docs/audit/INVENTARIO_CAMBIOS.md`
- `docs/audit/INVENTARIO_CANDIDATOS_GIT.md`
- `docs/development/GUIA_DEMOSTRACION_FUNCIONAL.md`
- `docs/development/INVENTARIO_VERTICAL.md`
- `docs/development/PRUEBAS.md`
- `docs/development/RESULTADOS_LOCALES.md`
- `docs/development/RESULTADOS_VERTICAL.md`
- `docs/proposals/02_vertical_academico_BORRADOR.sql`
- `docs/proposals/03_vertical_academico_REVISION.sql`
- `docs/proposals/CATALOGO_PERMISOS_ACADEMICOS_PROPUESTO.md`
- `docs/proposals/PRUEBA_AISLAMIENTO_DOS_USUARIOS.md`
- `docs/security/SEGURIDAD.md`
- `eslint.config.js`
- `package-lock.json`
- `package.json`
- `scripts/academic-disposable-session.mjs`
- `scripts/init-local-lab.mjs`
- `scripts/provision-local-user.mjs`
- `scripts/smoke-server.mjs`
- `scripts/test-local-db.mjs`
- `scripts/test-local-provision.mjs`
- `src/app.ts`
- `src/config/env.ts`
- `src/infrastructure/database/pool.ts`
- `src/infrastructure/database/transaction.ts`
- `src/infrastructure/shutdown.ts`
- `src/middleware/authentication.ts`
- `src/middleware/error-handler.ts`
- `src/middleware/request-context.ts`
- `src/modules/academic/README.md`
- `src/modules/academic/infrastructure/academic-repository.ts`
- `src/modules/audit/README.md`
- `src/modules/auth/README.md`
- `src/modules/auth/application/resolve-identity.ts`
- `src/modules/auth/infrastructure/user-repository.ts`
- `src/modules/authorization/README.md`
- `src/modules/authorization/application/capabilities.ts`
- `src/modules/dilemmas/README.md`
- `src/modules/evaluations/README.md`
- `src/modules/privacy/README.md`
- `src/modules/privacy/infrastructure/notices.ts`
- `src/modules/users/README.md`
- `src/server.ts`
- `src/shared/errors/http-error.ts`
- `tests/audit/regresion-desechable.mjs`
- `tests/compatibilidad/aislamiento-lectura-dos-usuarios.mjs`
- `tests/compatibilidad/concurrencia-lectura-local.mjs`
- `tests/compatibilidad/migracion-candidata.mjs`
- `tests/compatibilidad/vertical-funcional.mjs`
- `tests/fixtures/academico-minimo.sql`
- `tests/fixtures/vertical.sql`
- `tests/integration/database.test.ts`
- `tests/integration/vertical.test.ts`
- `tests/security/auth.test.ts`
- `tests/unit/config.test.ts`
- `tests/unit/shutdown.test.ts`
- `tests/unit/transaction.test.ts`
- `tsconfig.build.json`
- `tsconfig.json`
- `vitest.config.ts`

**Modificados sin preparar: 4**

- `.env.example`
- `AGENTS.md`
- `README.md`
- `docs/CONTRATOS_INTEGRACION.md`

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 1**

- `.env`

### LawWare / LawWare-context

- Ubicación: `DOCUMENTOS\LawWare\LawWare-context`.
- Remoto: https://github.com/Jesel8D/LawWare-context.git.
- Rama: `main`.
- Último commit local: `ee38ad09cc25094c8b8c6c37911d10ce7a5fd7b9`.
- Upstream: `origin/main`.

Ramas y últimos commits anunciados por el remoto:

- `main`: `ee38ad09cc25094c8b8c6c37911d10ce7a5fd7b9`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### LawWare / LawWare-database

- Ubicación: `DOCUMENTOS\LawWare\LawWare-database`.
- Remoto: https://github.com/Jesel8D/LawWare-database.git.
- Rama: `main`.
- Último commit local: `db02d7d5e86cd3148a122ed62a0928e498152046`.
- Upstream: `origin/main`.

Ramas y últimos commits anunciados por el remoto:

- `main`: `db02d7d5e86cd3148a122ed62a0928e498152046`.

**Sin seguimiento: 0**

Ninguno.

**Modificados sin preparar: 0**

Ninguno.

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 0**

Ninguno detectado fuera de dependencias y productos generados.

### LawWare / LawWare-frontend

- Ubicación: `DOCUMENTOS\LawWare\LawWare-frontend`.
- Remoto: https://github.com/Jesel8D/LawWare-frontend.git.
- Rama: `feat/frontend-foundation-onboarding`.
- Último commit local: `552e21a485eabf65aec311a9e95e0031a865acf3`.
- Upstream: `ninguno`.

Ramas y últimos commits anunciados por el remoto:

- `main`: `552e21a485eabf65aec311a9e95e0031a865acf3`.

**Sin seguimiento: 59**

- `docs/api/CONTRATOS.md`
- `docs/api/CONTRATO_FULL_STACK_PROPUESTO.md`
- `docs/architecture/ARQUITECTURA.md`
- `docs/design/SISTEMA_VISUAL.md`
- `docs/testing/PRUEBAS.md`
- `eslint.config.mjs`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `scripts/test-backend.mjs`
- `scripts/test-production-guard.mjs`
- `src/app/[section]/page.tsx`
- `src/app/acceso/page.tsx`
- `src/app/api/health/route.ts`
- `src/app/api/identity/route.ts`
- `src/app/api/vertical/bootstrap/route.ts`
- `src/app/api/vertical/lessons/[id]/progress/route.ts`
- `src/app/api/vertical/lessons/[id]/route.ts`
- `src/app/api/vertical/modules/[id]/route.ts`
- `src/app/api/vertical/notice/route.ts`
- `src/app/aprendizaje/[id]/page.tsx`
- `src/app/aprendizaje/leccion/[id]/page.tsx`
- `src/app/aprendizaje/page.tsx`
- `src/app/cuenta/aviso/page.tsx`
- `src/app/cuenta/page.tsx`
- `src/app/demo/[scenario]/[section]/page.tsx`
- `src/app/demo/registro/[step]/page.tsx`
- `src/app/error.tsx`
- `src/app/globals.css`
- `src/app/icon.svg`
- `src/app/layout.tsx`
- `src/app/loading.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/privacidad/aviso/page.tsx`
- `src/app/registro/page.tsx`
- `src/components/feedback/demo-banner.tsx`
- `src/components/layout/site-header.tsx`
- `src/features/academic/real-workspace.tsx`
- `src/features/dashboard/demo-workspace.tsx`
- `src/features/privacy/real-notice.tsx`
- `src/features/privacy/registration-flow.tsx`
- `src/lib/api/backend.ts`
- `src/lib/api/vertical.ts`
- `src/lib/auth/auth0.ts`
- `src/lib/demo.ts`
- `src/proxy.ts`
- `tests/e2e/experience.spec.ts`
- `tests/setup.ts`
- `tests/unit/academic-empty.test.tsx`
- `tests/unit/auth-config.test.ts`
- `tests/unit/backend.test.ts`
- `tests/unit/demo.test.ts`
- `tests/unit/identity-route.test.ts`
- `tests/unit/registration.test.tsx`
- `tests/unit/vertical-security.test.ts`
- `tsconfig.json`
- `vitest.config.ts`

**Modificados sin preparar: 5**

- `.env.example`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `docs/FLUJO_PRIVACIDAD.md`

**Preparados: 0**

Ninguno.

**Conflictos: 0**

Ninguno.

**Ignorados relevantes o sensibles: 2**

- `.env.local`
- `next-env.d.ts`

## Comparación de archivos de VulnTrack fuera de Git


### aceptacion-rc1/

Resultado por contenido: {'no encontrado en historia remota': 16}.

No encontrados por contenido en las ramas e historia remotas:

- `01_MATRIZ_REQUISITOS_COBERTURA.md`
- `02_CHECKLIST_ACEPTACION.md`
- `03_GUION_DEMOSTRACION.md`
- `04_DECISIONES_PENDIENTES.md`
- `05_DEFECTOS_RIESGOS.md`
- `06_MANIFIESTO_RC1.md`
- `07_PROPUESTA_RC2.md`
- `manifiesto_rc1.json`
- `README.md`
- `SHA256SUMS.txt`
- `evidencia\dashboard-actual.png`
- `evidencia\historial-actual.png`
- `evidencia\inspeccionar_navegador.mjs`
- `evidencia\navegador-actual.json`
- `evidencia\referencias-git.json`
- `evidencia\verificacion-actual.json`

### fase1-seguridad/

Resultado por contenido: {'punta remota': 3}.


### fase2a-seguridad/

Resultado por contenido: {'punta remota': 8}.


### fase2b-seguridad/

Resultado por contenido: {'punta remota': 11, 'no encontrado en historia remota': 7}.

No encontrados por contenido en las ramas e historia remotas:

- `backend\docs\V2_PHASE2B_LOCAL_UPGRADE.md`
- `evidencia\network-lab-results.json`
- `evidencia\RESULTADOS.md`
- `evidencia\security-phase2b-1440.png`
- `evidencia\security-phase2b-390.png`
- `evidencia\validation-summary.json`
- `evidencia\verification-persistence.json`

### fase2c-seguridad/

Resultado por contenido: {'punta remota': 4, 'no encontrado en historia remota': 7}.

No encontrados por contenido en las ramas e historia remotas:

- `evidencia\egress-lab-results.json`
- `evidencia\phase2b-network-lab-results.json`
- `evidencia\RESULTADOS.md`
- `evidencia\security-regression-1440.png`
- `evidencia\security-regression-390.png`
- `evidencia\validation-summary.json`
- `evidencia\verification-persistence.json`

### rc1/

Resultado por contenido: {'no encontrado en historia remota': 14, 'punta remota': 8}.

No encontrados por contenido en las ramas e historia remotas:

- `README.md`
- `docs\V2_RC1_INTEGRATION_REPORT.md`
- `evidence\final-protection.json`
- `evidence\publication-secret-check.json`
- `evidence\recovery-results.json`
- `screenshots\dashboard-1280.png`
- `screenshots\dashboard-1440.png`
- `screenshots\dashboard-375.png`
- `screenshots\dashboard-768.png`
- `screenshots\dashboard-error.png`
- `screenshots\history-1440.png`
- `screenshots\restored-review-1440.png`
- `screenshots\security-1440.png`
- `screenshots\technology-cpe-375.png`

- `INICIAR_VULNTRACK.md`: no encontrado en historia remota.

- `INICIAR_VULNTRACK_RC1.md`: no encontrado en historia remota.

- `REPORTE_FASE1_SEGURIDAD.md`: no encontrado en historia remota.

- `REPORTE_FASE2A_SEGURIDAD.md`: no encontrado en historia remota.

- `REPORTE_FASE2B_SEGURIDAD.md`: no encontrado en historia remota.

- `REPORTE_FASE2C_SEGURIDAD.md`: no encontrado en historia remota.

- `REPORTE_V2_RC1.md`: no encontrado en historia remota.

Los binarios de instalación y paquetes en `.setup/`, y archivos privados o de más de 8 MB, no se evaluaron para publicación. Comparar su contenido con Git no reemplaza un respaldo independiente ni revisión de privacidad.

## Archivos presentes en los commits locales

Estos archivos pertenecen al commit indicado por `HEAD`. En los repositorios sincronizados coincide con el upstream; en LawWare backend y frontend el commit coincide con `origin/main`, pero las versiones modificadas o no seguidas listadas arriba no están incluidas. Los repositorios FitGraph no tienen aún un árbol confirmado.


### FitGraph / FitGraph-backend: 0 rutas confirmadas en HEAD

Sin commit local.

### FitGraph / FitGraph-context: 0 rutas confirmadas en HEAD

Sin commit local.

### FitGraph / FitGraph-database: 0 rutas confirmadas en HEAD

Sin commit local.

### FitGraph / FitGraph-frontend: 0 rutas confirmadas en HEAD

Sin commit local.

### VulnTrack / vuln-track-backend: 178 rutas confirmadas en HEAD

- `.dockerignore`
- `.env.example`
- `.gitignore`
- `Dockerfile`
- `README.md`
- `alembic.ini`
- `alembic/env.py`
- `alembic/script.py.mako`
- `alembic/versions/0001_verified_database_v1.py`
- `alembic/versions/0002_asset_owner.py`
- `alembic/versions/0003_mvp_cpe.py`
- `alembic/versions/0004_mvp_cve.py`
- `api-tests/v2/AUTENTICACION.md`
- `api-tests/v2/EJECUCION.md`
- `api-tests/v2/FIXTURES.md`
- `api-tests/v2/LIMITACIONES.md`
- `api-tests/v2/MATRIZ_ENDPOINTS.md`
- `api-tests/v2/README.md`
- `api-tests/v2/RESULTADOS.md`
- `api-tests/v2/VulnTrack-V2.postman_collection.json`
- `api-tests/v2/baseline-contract.json`
- `api-tests/v2/build.py`
- `api-tests/v2/examples/known-issues.json`
- `api-tests/v2/examples/responses.json`
- `api-tests/v2/examples/results-summary.json`
- `api-tests/v2/examples/tooling-audit-summary.json`
- `api-tests/v2/format_literals.py`
- `api-tests/v2/local.postman_environment.json`
- `api-tests/v2/openapi.json`
- `api-tests/v2/package-lock.json`
- `api-tests/v2/package.json`
- `api-tests/v2/persistent-development.postman_environment.json`
- `api-tests/v2/probe_known_issues.py`
- `api-tests/v2/requirements-api.lock`
- `api-tests/v2/run-newman.cjs`
- `api-tests/v2/run.py`
- `api-tests/v2/test.postman_environment.json`
- `api-tests/v2/validate.py`
- `api-tests/v2/vendor/postman-collection-v2.1.schema.json`
- `app/__init__.py`
- `app/api/__init__.py`
- `app/api/analyses.py`
- `app/api/cpe.py`
- `app/api/dependencies.py`
- `app/api/router.py`
- `app/api/v2_dashboard.py`
- `app/api/v2_nvd.py`
- `app/api/v2_resources.py`
- `app/api/v2_targets.py`
- `app/api_documentation.py`
- `app/api_examples.py`
- `app/core/__init__.py`
- `app/core/config.py`
- `app/core/cors.py`
- `app/core/errors.py`
- `app/core/http.py`
- `app/core/registration.py`
- `app/core/security.py`
- `app/db/__init__.py`
- `app/db/adopt_schema.py`
- `app/db/base.py`
- `app/db/coordination.py`
- `app/db/cpe_guards.sql`
- `app/db/cpe_table.sql`
- `app/db/cve_schema.sql`
- `app/db/database_v1_catalog.json`
- `app/db/mvp_a_manifest.json`
- `app/db/mvp_b_manifest.json`
- `app/db/mvp_cpe_catalog.json`
- `app/db/mvp_cve_catalog.json`
- `app/db/session.py`
- `app/db/v2_additions_catalog.json`
- `app/db/v2_compatibility.py`
- `app/db/v2_source_manifest.json`
- `app/db/v2_stabilized_catalog.json`
- `app/db/verify_schema.py`
- `app/db/workspace_context.py`
- `app/integrations/__init__.py`
- `app/integrations/nvd.py`
- `app/integrations/nvd_cve.py`
- `app/main.py`
- `app/models/__init__.py`
- `app/models/cpe.py`
- `app/models/database_v1.py`
- `app/schemas/__init__.py`
- `app/schemas/analyses.py`
- `app/schemas/assets.py`
- `app/schemas/cpe.py`
- `app/schemas/registration.py`
- `app/services/__init__.py`
- `app/services/analyses.py`
- `app/services/applicability.py`
- `app/services/assets.py`
- `app/services/authorization.py`
- `app/services/cpe.py`
- `app/services/cve_worker.py`
- `app/services/registration.py`
- `dev/v2/.env.example`
- `dev/v2/compose.yaml`
- `docs/API_ENDPOINTS.md`
- `docs/ARCHITECTURE.md`
- `docs/AUTHENTICATION.md`
- `docs/CORS.md`
- `docs/DATABASE_INTEGRATION.md`
- `docs/DATABASE_V1_1_COORDINATION.md`
- `docs/FRONTEND_MOBILE_INTEGRATION.md`
- `docs/IDEMPOTENCY.md`
- `docs/INSPECTION.md`
- `docs/INTEGRATION_SECURITY_REVIEW.md`
- `docs/JWT_SECURITY_REVIEW.md`
- `docs/MIGRATIONS.md`
- `docs/MVP_A.md`
- `docs/MVP_A_RESULTS.md`
- `docs/MVP_B.md`
- `docs/MVP_B_RESULTS.md`
- `docs/MVP_V2_COMPATIBILITY.md`
- `docs/OPEN_DECISIONS.md`
- `docs/RECOVERY.md`
- `docs/SELF_SERVICE_REGISTRATION.md`
- `docs/SELF_SERVICE_REGISTRATION_RESULTS.md`
- `docs/TEST_RESULTS.md`
- `docs/TEST_RESULTS_V1.md`
- `docs/TEST_RESULTS_V1_1.md`
- `docs/TEST_RESULTS_V1_2.md`
- `docs/V2_NEWMAN_DEPENDENCIES.md`
- `docs/V2_NVD_INTEGRATION.md`
- `docs/V2_PERSISTENT_DEVELOPMENT.md`
- `docs/V2_STABILIZATION_REPORT.md`
- `docs/V2_STABILIZATION_RESULTS.json`
- `docs/evidence/MVP_B_TESTS.json`
- `docs/proposals/database-v1.1-bootstrap.patch`
- `docs/proposals/database-v1.1-manifest.json`
- `docs/proposals/database-v11-ownership.sql`
- `pyproject.toml`
- `requirements-dev.lock`
- `requirements.lock`
- `scripts/database_proposal.py`
- `scripts/disposable_v2.py`
- `scripts/provision_user.py`
- `scripts/test_postgres.py`
- `scripts/test_registration_container.py`
- `scripts/test_v2_persistence.py`
- `scripts/test_v2_registration.py`
- `scripts/v2_development.py`
- `tests/__init__.py`
- `tests/conftest.py`
- `tests/cpe_support.py`
- `tests/cve_support.py`
- `tests/fixtures/README.md`
- `tests/fixtures/nvd_cpe_alternative_verified.json`
- `tests/fixtures/nvd_cpe_verified.json`
- `tests/fixtures/nvd_cve_verified.json`
- `tests/integration/__init__.py`
- `tests/integration/test_browser_http_contract.py`
- `tests/integration/test_client_contract.py`
- `tests/integration/test_migrations.py`
- `tests/integration/test_mvp_b_migrations.py`
- `tests/integration/test_mvp_cpe.py`
- `tests/integration/test_mvp_migrations.py`
- `tests/integration/test_ownership.py`
- `tests/integration/test_postgres.py`
- `tests/integration/test_schema_adoption.py`
- `tests/integration/test_v2_registration.py`
- `tests/integration/test_v2_stabilization.py`
- `tests/integration/test_z_mvp_b.py`
- `tests/unit/__init__.py`
- `tests/unit/test_api.py`
- `tests/unit/test_applicability.py`
- `tests/unit/test_client_contract.py`
- `tests/unit/test_core.py`
- `tests/unit/test_cors.py`
- `tests/unit/test_database_proposal.py`
- `tests/unit/test_jwt_review.py`
- `tests/unit/test_nvd_cpe.py`
- `tests/unit/test_nvd_cve.py`
- `tests/unit/test_registration.py`
- `tests/unit/test_v2_development_safety.py`
- `tests/unit/test_workspace_context.py`

### VulnTrack / vuln-track-context: 83 rutas confirmadas en HEAD

- `AGENTS.md`
- `README.md`
- `context/decisions.json`
- `context/project.json`
- `diagrams/architecture.mmd`
- `diagrams/asset_registration_sequence.mmd`
- `diagrams/cve_assessment_sequence.mmd`
- `diagrams/data_model.mmd`
- `diagrams/implementation_roadmap.mmd`
- `diagrams/proposed_asset_flow.mmd`
- `diagrams/trust_boundaries.mmd`
- `diagrams/zap_baseline_sequence.mmd`
- `docs/ACCEPTANCE_CRITERIA.md`
- `docs/API_CONTRACT.md`
- `docs/API_CONTRACT_DRAFT.md`
- `docs/ARCHITECTURE.md`
- `docs/ASSET_CONTRACT_PROPOSAL.md`
- `docs/DATABASE_V1_PROGRESS.md`
- `docs/DATA_DICTIONARY_DRAFT.md`
- `docs/DATA_MODEL.md`
- `docs/DATA_MODEL_PROPOSAL.md`
- `docs/DECISIONS_AND_OPEN_QUESTIONS.md`
- `docs/DECISION_APPROVAL_CHECKLIST.md`
- `docs/DEVELOPER_WORK_DISTRIBUTION.md`
- `docs/DOCUMENTATION_AUDIT.md`
- `docs/EXTERNAL_INTEGRATIONS.md`
- `docs/IDENTITY_AND_ACCESS_PROPOSAL.md`
- `docs/IMPLEMENTATION_MASTER_PLAN.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/IMPLEMENTATION_READINESS_REVIEW.md`
- `docs/INTEGRATION_SECURITY_REVIEW.md`
- `docs/MOBILE_REPOSITORY_STRATEGY.md`
- `docs/MVP_APPROVAL_RECORD.md`
- `docs/PROJECT_CONTEXT.md`
- `docs/PROJECT_HANDOFF.md`
- `docs/PROJECT_MASTER_CONTEXT.md`
- `docs/REMOTE_BACKUP_INVENTORY.md`
- `docs/REPOSITORY_ACCESS_DIAGNOSTICS.md`
- `docs/REPOSITORY_READINESS.md`
- `docs/REQUIREMENTS.md`
- `docs/REQUIREMENTS_TRACEABILITY.md`
- `docs/SECURITY_BOUNDARIES.md`
- `docs/SETUP_NEW_PC.md`
- `docs/STACK_EVALUATION.md`
- `docs/TECHNICAL_DECISION_PACKAGE.md`
- `docs/TECHNICAL_RISK_REGISTER.md`
- `docs/TEST_STRATEGY.md`
- `docs/THREAT_MODEL.md`
- `docs/VULNTRACK_MVP_CONTRACT.md`
- `research/SOURCE_IMPORT_MANIFEST.md`
- `research/architecture-audit/ANALISIS_MIGRACIONES.md`
- `research/architecture-audit/AUDITORIA_EJECUTIVA.md`
- `research/architecture-audit/AUDITORIA_SEGURIDAD.md`
- `research/architecture-audit/COMPARACION_ARQUITECTURAS.md`
- `research/architecture-audit/DECISIONES_PENDIENTES.md`
- `research/architecture-audit/MATRIZ_TRAZABILIDAD.md`
- `research/architecture-audit/PLAN_INTEGRACION.md`
- `research/architecture-audit/PROPUESTA_ARQUITECTURA_OBJETIVO.md`
- `research/local-preservation/README.md`
- `research/local-preservation/database_v1-diagram-uncommitted.patch`
- `research/mvp-consolidation/CONTRATO_API_MVP.md`
- `research/mvp-consolidation/CONTRATO_CONSULTA_CVE.md`
- `research/mvp-consolidation/CONTRATO_IDENTIFICACION_CPE.md`
- `research/mvp-consolidation/DECISIONES_PARA_APROBACION.md`
- `research/mvp-consolidation/FORMULARIO_ACTIVOS_DEFINITIVO_PROPUESTO.md`
- `research/mvp-consolidation/FUENTES_Y_TRAZABILIDAD.md`
- `research/mvp-consolidation/MATRIZ_COMPATIBILIDAD_IMPLEMENTACIONES.md`
- `research/mvp-consolidation/MODELO_DATOS_PROPUESTO.md`
- `research/mvp-consolidation/PLAN_IMPLEMENTACION_MVP.md`
- `research/mvp-consolidation/REQUISITOS_Y_CRITERIOS_ACEPTACION.md`
- `research/mvp-consolidation/RESUMEN_PARA_DESARROLLADORES.md`
- `research/mvp-consolidation/VULNTRACK_MVP_CONTRACT_PROPOSAL.md`
- `research/nvd-cpe/CONTRATO_API_PROPUESTO.md`
- `research/nvd-cpe/DECISIONES_PENDIENTES.md`
- `research/nvd-cpe/FORMULARIO_REGISTRO_ACTIVOS.md`
- `research/nvd-cpe/FUENTES_Y_EVIDENCIAS.md`
- `research/nvd-cpe/FUNDAMENTOS_CPE_NVD.md`
- `research/nvd-cpe/MATRIZ_COMPATIBILIDAD.md`
- `research/nvd-cpe/MATRIZ_PRODUCTOS_NVD.md`
- `research/nvd-cpe/MODELO_DATOS_CPE_CVE.md`
- `research/nvd-cpe/PLAN_IMPLEMENTACION.md`
- `research/nvd-cpe/PRUEBAS_CONCEPTO.md`
- `research/nvd-cpe/RESUMEN_EJECUTIVO.md`

### VulnTrack / vuln-track-database: 33 rutas confirmadas en HEAD

- `.env.example`
- `.gitignore`
- `README.md`
- `compose.yaml`
- `diagrams/database_v1.mmd`
- `diagrams/database_v2.mmd`
- `docs/DATABASE_V2_PLAN.md`
- `docs/PROJECT_CONTEXT_AND_LIMITATIONS.md`
- `docs/PROVISIONAL_DECISIONS.md`
- `docs/SCHEMA.md`
- `docs/SECURITY_REVIEW.md`
- `docs/SELF_SERVICE_REGISTRATION.md`
- `docs/SELF_SERVICE_REGISTRATION_RESULTS.md`
- `docs/TEST_RESULTS.md`
- `docs/V2_PERSISTENT_DEVELOPMENT.md`
- `docs/V2_STABILIZATION_RESULTS.md`
- `docs/VALIDACION_SEGURIDAD_V2.md`
- `init/00-bootstrap.sh`
- `seed/001_demo.sql`
- `sql/001_schema.sql`
- `sql/002_privileges.sql`
- `sql/003_queries.sql`
- `sql/004_v2_application_model.sql`
- `sql/005_v2_nvd_evidence.sql`
- `sql/006_self_service_registration.sql`
- `sql/007_v2_stabilization.sql`
- `tests/001_integrity.sql`
- `tests/002_v2_security.sql`
- `tests/003_v2_adversarial.sql`
- `tests/004_v2_workspace_bootstrap.sql`
- `tests/005_self_service_privileges.sql`
- `tests/006_v2_stabilization.sql`
- `tests/run.sh`

### VulnTrack / vuln-track-frontend: 108 rutas confirmadas en HEAD

- `.env.example`
- `.gitignore`
- `.interface-design/mvp-b.md`
- `.interface-design/system.md`
- `README.md`
- `docs/API.md`
- `docs/AUTH_AUDIT.md`
- `docs/DESIGN_SKILL.md`
- `docs/MVP_B_WEB.md`
- `docs/MVP_B_WEB_RESULTS.md`
- `docs/SELF_SERVICE_REGISTRATION.md`
- `docs/SELF_SERVICE_REGISTRATION_RESULTS.md`
- `docs/TEST_RESULTS.md`
- `docs/V2_WORKSPACE_UI.md`
- `docs/evidence/MVP_B_WEB_TESTS.json`
- `docs/screenshots/candidates-1280.png`
- `docs/screenshots/dashboard-1440.png`
- `docs/screenshots/detail-375.png`
- `docs/screenshots/history-375.png`
- `docs/screenshots/login-1440.png`
- `docs/screenshots/mvp-b/finding-1440.png`
- `docs/screenshots/mvp-b/finding-375.png`
- `docs/screenshots/mvp-b/history-375.png`
- `docs/screenshots/mvp-b/responsive.json`
- `docs/screenshots/mvp-b/run-1440.png`
- `docs/screenshots/mvp-b/run-375.png`
- `docs/screenshots/responsive.json`
- `docs/screenshots/self-service-registration-375.png`
- `eslint.config.js`
- `index.html`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `public/favicon.svg`
- `public/licenses/IBM-Plex-Mono.txt`
- `public/licenses/IBM-Plex-Sans.txt`
- `scripts/dev_stack.py`
- `scripts/v2_registration_stack.py`
- `src/app/App.tsx`
- `src/components/TextField.tsx`
- `src/components/ui.tsx`
- `src/features/analyses/AnalysisSection.tsx`
- `src/features/analyses/FindingsTable.tsx`
- `src/features/analyses/Metrics.tsx`
- `src/features/analyses/ReviewForm.tsx`
- `src/features/analyses/RunStatus.tsx`
- `src/features/analyses/SourceDescription.tsx`
- `src/features/analyses/intents.ts`
- `src/features/analyses/presentation.ts`
- `src/features/assets/AssetCollection.tsx`
- `src/features/auth/AuthProvider.tsx`
- `src/features/auth/context.ts`
- `src/features/auth/session.ts`
- `src/features/cpe/CurrentIdentification.tsx`
- `src/features/v2/ApplicationTargets.tsx`
- `src/features/v2/FindingRecommendations.tsx`
- `src/features/v2/HistoricalFindingCard.tsx`
- `src/features/v2/V2CveAnalysis.tsx`
- `src/features/v2/WorkspaceContext.tsx`
- `src/features/v2/analysisIntents.ts`
- `src/hooks/analyses.ts`
- `src/hooks/queries.ts`
- `src/hooks/useCooldown.ts`
- `src/layouts/AppLayout.tsx`
- `src/layouts/V2Layout.tsx`
- `src/main.tsx`
- `src/pages/AccountPage.tsx`
- `src/pages/AnalysisHistoryPage.tsx`
- `src/pages/AnalysisRunPage.tsx`
- `src/pages/AssetDetailPage.tsx`
- `src/pages/AssetsPage.tsx`
- `src/pages/DashboardPage.tsx`
- `src/pages/FindingPage.tsx`
- `src/pages/HistoryPage.tsx`
- `src/pages/IdentificationPage.tsx`
- `src/pages/LoginPage.tsx`
- `src/pages/NotFoundPage.tsx`
- `src/pages/RegisterAssetPage.tsx`
- `src/pages/RegisterPage.tsx`
- `src/pages/V2AnalysisHistoryPage.tsx`
- `src/pages/V2ApplicationPage.tsx`
- `src/pages/V2ApplicationsPage.tsx`
- `src/pages/V2DashboardPage.tsx`
- `src/pages/V2SecurityAnalysisPage.tsx`
- `src/services/analysisContract.ts`
- `src/services/api.ts`
- `src/services/v2Contract.ts`
- `src/services/validation.ts`
- `src/styles/app.css`
- `src/styles/v2.css`
- `src/types/api.ts`
- `src/types/v2.ts`
- `tests/__init__.py`
- `tests/e2e/__init__.py`
- `tests/e2e/api_server.py`
- `tests/e2e/registration.spec.ts`
- `tests/e2e/web.spec.ts`
- `tests/e2e/z-cve.spec.ts`
- `tests/unit/analyses.test.ts`
- `tests/unit/analysisComponents.test.tsx`
- `tests/unit/analysisFixtures.ts`
- `tests/unit/api.test.ts`
- `tests/unit/components.test.tsx`
- `tests/unit/registration.test.tsx`
- `tests/unit/setup.ts`
- `tests/unit/validation.test.ts`
- `tsconfig.json`
- `vite.config.ts`

### LawWare / LawWare-backend: 16 rutas confirmadas en HEAD

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `docs/CONTRATOS_INTEGRACION.md`
- `src/config/.gitkeep`
- `src/middleware/.gitkeep`
- `src/modules/academic/.gitkeep`
- `src/modules/audit/.gitkeep`
- `src/modules/auth/.gitkeep`
- `src/modules/dilemmas/.gitkeep`
- `src/modules/evaluations/.gitkeep`
- `src/modules/privacy/.gitkeep`
- `src/modules/users/.gitkeep`
- `src/shared/.gitkeep`

### LawWare / LawWare-context: 11 rutas confirmadas en HEAD

- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `architecture/ARQUITECTURA_GENERAL.md`
- `decisions/DECISIONES_PENDIENTES.md`
- `reports/DICTAMEN_DE_REVISION_HISTORICO.md`
- `reports/ESTADO_APROBACION.md`
- `reports/HALLAZGOS_AUDITORIA.md`
- `reports/REORGANIZACION_PROYECTO.md`
- `reports/REVISION_PRE_PUBLICACION.md`

### LawWare / LawWare-database: 36 rutas confirmadas en HEAD

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `diagrams/modelo_dbdiagram_v2_1.dbml`
- `docs/VALIDACION_LOCAL.md`
- `docs/guia_integracion_historica.md`
- `docs/test-results/MANIFIESTO_EVIDENCIA.json`
- `docs/test-results/comparacion_restricciones.json`
- `docs/test-results/historico_ejecucion_1.log`
- `docs/test-results/historico_ejecucion_2.log`
- `docs/test-results/historico_ejecucion_final_1.log`
- `docs/test-results/historico_ejecucion_final_2.log`
- `docs/test-results/reorganizado_validacion_final_1.log`
- `docs/test-results/reorganizado_validacion_final_2.log`
- `docs/test-results/resultado_validacion_estatica_historico.json`
- `scripts/utilities/04_consultas_forenses.sql`
- `scripts/validation/07_comparar_catalogo.py`
- `scripts/validation/08_comparar_restricciones.py`
- `scripts/validation/99_validacion_estatica.py`
- `scripts/validation/capturar_validacion.py`
- `scripts/validation/ejecutar_validacion_local.py`
- `sql/baseline/LawWare_v2_00_esquema.sql`
- `sql/baseline/LawWare_v2_01_integridad.sql`
- `sql/baseline/LawWare_v2_02_seguridad_rls.sql`
- `sql/migrations/v2.1/01_migracion_trazabilidad_auditoria_v2_1.sql`
- `tests/adversarial/02_pruebas_adversariales_trazabilidad_v2_1.sql`
- `tests/audit/casos_independientes.py`
- `tests/concurrency/08_pruebas_concurrencia.py`
- `tests/fixtures/concurrencia.sql`
- `tests/fixtures/privacidad.sql`
- `tests/integration/06_pruebas_roles_runtime.sql`
- `tests/privacy/casos_independientes.py`
- `tests/safe_test_cluster.py`
- `tests/security/casos_independientes.py`

### LawWare / LawWare-frontend: 13 rutas confirmadas en HEAD

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `docs/FLUJO_PRIVACIDAD.md`
- `src/app/.gitkeep`
- `src/components/.gitkeep`
- `src/features/.gitkeep`
- `src/hooks/.gitkeep`
- `src/lib/.gitkeep`
- `src/styles/.gitkeep`
- `src/types/.gitkeep`

## Detalle de repositorios temporales


### `DOCUMENTOS\LawWare\_local\temporary\clon_simulado_0d3f7f91\fuente_git`

Sin remoto ni commits, rama `master`; 36 rutas preparadas, sin archivos modificados ni no seguidos:

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `diagrams/modelo_dbdiagram_v2_1.dbml`
- `docs/VALIDACION_LOCAL.md`
- `docs/guia_integracion_historica.md`
- `docs/test-results/MANIFIESTO_EVIDENCIA.json`
- `docs/test-results/comparacion_restricciones.json`
- `docs/test-results/historico_ejecucion_1.log`
- `docs/test-results/historico_ejecucion_2.log`
- `docs/test-results/historico_ejecucion_final_1.log`
- `docs/test-results/historico_ejecucion_final_2.log`
- `docs/test-results/reorganizado_validacion_final_1.log`
- `docs/test-results/reorganizado_validacion_final_2.log`
- `docs/test-results/resultado_validacion_estatica_historico.json`
- `scripts/utilities/04_consultas_forenses.sql`
- `scripts/validation/07_comparar_catalogo.py`
- `scripts/validation/08_comparar_restricciones.py`
- `scripts/validation/99_validacion_estatica.py`
- `scripts/validation/capturar_validacion.py`
- `scripts/validation/ejecutar_validacion_local.py`
- `sql/baseline/LawWare_v2_00_esquema.sql`
- `sql/baseline/LawWare_v2_01_integridad.sql`
- `sql/baseline/LawWare_v2_02_seguridad_rls.sql`
- `sql/migrations/v2.1/01_migracion_trazabilidad_auditoria_v2_1.sql`
- `tests/adversarial/02_pruebas_adversariales_trazabilidad_v2_1.sql`
- `tests/audit/casos_independientes.py`
- `tests/concurrency/08_pruebas_concurrencia.py`
- `tests/fixtures/concurrencia.sql`
- `tests/fixtures/privacidad.sql`
- `tests/integration/06_pruebas_roles_runtime.sql`
- `tests/privacy/casos_independientes.py`
- `tests/safe_test_cluster.py`
- `tests/security/casos_independientes.py`

### `DOCUMENTOS\LawWare\_local\temporary\clon_simulado_77c6d98c\fuente_git`

Sin remoto ni commits, rama `master`; 36 rutas preparadas, sin archivos modificados ni no seguidos:

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `diagrams/modelo_dbdiagram_v2_1.dbml`
- `docs/VALIDACION_LOCAL.md`
- `docs/guia_integracion_historica.md`
- `docs/test-results/MANIFIESTO_EVIDENCIA.json`
- `docs/test-results/comparacion_restricciones.json`
- `docs/test-results/historico_ejecucion_1.log`
- `docs/test-results/historico_ejecucion_2.log`
- `docs/test-results/historico_ejecucion_final_1.log`
- `docs/test-results/historico_ejecucion_final_2.log`
- `docs/test-results/reorganizado_validacion_final_1.log`
- `docs/test-results/reorganizado_validacion_final_2.log`
- `docs/test-results/resultado_validacion_estatica_historico.json`
- `scripts/utilities/04_consultas_forenses.sql`
- `scripts/validation/07_comparar_catalogo.py`
- `scripts/validation/08_comparar_restricciones.py`
- `scripts/validation/99_validacion_estatica.py`
- `scripts/validation/capturar_validacion.py`
- `scripts/validation/ejecutar_validacion_local.py`
- `sql/baseline/LawWare_v2_00_esquema.sql`
- `sql/baseline/LawWare_v2_01_integridad.sql`
- `sql/baseline/LawWare_v2_02_seguridad_rls.sql`
- `sql/migrations/v2.1/01_migracion_trazabilidad_auditoria_v2_1.sql`
- `tests/adversarial/02_pruebas_adversariales_trazabilidad_v2_1.sql`
- `tests/audit/casos_independientes.py`
- `tests/concurrency/08_pruebas_concurrencia.py`
- `tests/fixtures/concurrencia.sql`
- `tests/fixtures/privacidad.sql`
- `tests/integration/06_pruebas_roles_runtime.sql`
- `tests/privacy/casos_independientes.py`
- `tests/safe_test_cluster.py`
- `tests/security/casos_independientes.py`

### `DOCUMENTOS\LawWare\_local\temporary\clon_simulado_7b36c14f\fuente_git`

Sin remoto ni commits, rama `master`; 36 rutas preparadas, sin archivos modificados ni no seguidos:

- `.env.example`
- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `diagrams/modelo_dbdiagram_v2_1.dbml`
- `docs/VALIDACION_LOCAL.md`
- `docs/guia_integracion_historica.md`
- `docs/test-results/MANIFIESTO_EVIDENCIA.json`
- `docs/test-results/comparacion_restricciones.json`
- `docs/test-results/historico_ejecucion_1.log`
- `docs/test-results/historico_ejecucion_2.log`
- `docs/test-results/historico_ejecucion_final_1.log`
- `docs/test-results/historico_ejecucion_final_2.log`
- `docs/test-results/reorganizado_validacion_final_1.log`
- `docs/test-results/reorganizado_validacion_final_2.log`
- `docs/test-results/resultado_validacion_estatica_historico.json`
- `scripts/utilities/04_consultas_forenses.sql`
- `scripts/validation/07_comparar_catalogo.py`
- `scripts/validation/08_comparar_restricciones.py`
- `scripts/validation/99_validacion_estatica.py`
- `scripts/validation/capturar_validacion.py`
- `scripts/validation/ejecutar_validacion_local.py`
- `sql/baseline/LawWare_v2_00_esquema.sql`
- `sql/baseline/LawWare_v2_01_integridad.sql`
- `sql/baseline/LawWare_v2_02_seguridad_rls.sql`
- `sql/migrations/v2.1/01_migracion_trazabilidad_auditoria_v2_1.sql`
- `tests/adversarial/02_pruebas_adversariales_trazabilidad_v2_1.sql`
- `tests/audit/casos_independientes.py`
- `tests/concurrency/08_pruebas_concurrencia.py`
- `tests/fixtures/concurrencia.sql`
- `tests/fixtures/privacidad.sql`
- `tests/integration/06_pruebas_roles_runtime.sql`
- `tests/privacy/casos_independientes.py`
- `tests/safe_test_cluster.py`
- `tests/security/casos_independientes.py`
