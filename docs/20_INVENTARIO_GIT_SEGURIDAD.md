# Inventario Git y revisión de seguridad — 2D

Fecha: 18/11/2026. Revisión local sin staging, commits, pushes ni publicación. Los cuatro repositorios tienen rama local `main` sin commits y `origin` configurado; `git ls-remote --symref origin` terminó 0 sin referencias en los cuatro. `gh api` informó los cuatro privados, rama predeterminada `main` y tamaño 0. Esto verifica acceso de la cuenta actual, no acceso del evaluador ni que el código esté publicado.

Actualización G1: se añadieron copias Cypher verificadas a `database/neo4j/modelo-2.2/`, sin commit; los totales del análisis anterior de esta página son históricos. Los manifiestos actuales de candidatos y el plan multiproyecto están fuera de los repositorios, pendientes de revisión y autorización.

## Inventario candidato para versionar, sujeto a revisión

La lista exacta y actual se obtiene desde cada repositorio con `git ls-files --cached --others --exclude-standard`; no equivale a contenido ya versionado. Todos los archivos se encuentran sin seguimiento. Los grupos siguientes son candidatos, **no autorización para publicar**:

| Repositorio | Familias candidatas |
|---|---|
| context | `.gitignore`, `AGENTS.md`, `README.md`, `adr/`, `docs/*.md`, `docs/recursos/arquitectura-fitgraph.svg`, `instrucciones/`, `scripts/medir_lecturas_2d.cjs`. Revisar enlaces que apuntan a fuentes locales excluidas. |
| database | `.gitignore`, `.env.example`, `AGENTS.md`, `README.md`, `compose.integrado.yaml`, `postgres/*.sql`, `mongodb/*.js`, `neo4j/03_auditoria_ri04_corregida.cypher`, `tests/`. Los scripts de grafo completos aún no están en este inventario. |
| backend | `.gitignore`, `.env.example`, `AGENTS.md`, `README.md`, `package*.json`, `src/`, `tests/`. Revisar ejemplos antes de publicar. |
| frontend | `.gitignore`, `AGENTS.md`, `README.md`, configuración Vite/TypeScript/Playwright, `index.html`, `public/`, `src/`, `tests/`, `package*.json`. Las pruebas reales crean una sesión ficticia y no la eliminan. |

## No incluir sin revisión y autorización

- `.env` y variantes reales, contraseñas, tokens, claves/certificados, bases locales y logs: quedan excluidos por las reglas relevantes. `.env.example` es excepción intencional y debe contener solo marcadores o datos ficticios; verificar antes de compartir.
- `FitGraph-context/fuentes-locales/`: JSON histórico, PDF, fuentes originales, scripts Neo4j y capturas. Se conserva ignorado; decidir cómo suministrar una copia autorizada y depurada de los scripts necesarios para instalación reproducible.
- `node_modules/`, `dist/`, `test-results/`, `playwright-report/`, archivos `.tsbuildinfo` y otros productos locales: no forman parte del código fuente. `git check-ignore` confirmó las carpetas existentes correspondientes.
- Capturas y respuesta sanitizada: contienen usuarios/UUID y notas ficticias. En los ocho PNG de la corrida 2D Pillow no encontró metadatos declarados; se revisaron visualmente las vistas de usuarios y detalle y una selección 2C.2. Esto no es una revisión de todas las imágenes ni garantiza ausencia de datos sensibles: revisar cada archivo y recorte antes de compartir.

Se reforzaron reglas `.gitignore` de database/backend/frontend para archivos `.p12`, `.pfx`, `.sqlite` y `.db` donde faltaban. Ignorar no elimina archivos ni protege los que ya estén seguidos; aquí no hay archivos seguidos. Comprobar también variantes, artefactos nuevos y cualquier copia fuera de estos repositorios.

## Método y límites de la revisión

Se compararon, sin imprimirlos, valores de campos `PASS`, `SECRET`, `TOKEN` o `KEY` de al menos ocho caracteres de los `.env` locales con los archivos candidatos de hasta 4 MB, y se buscaron patrones de claves privadas y tokens GitHub. En la revisión final se examinaron 89 candidatos (29 context, 16 database, 20 backend, 24 frontend) y no se encontraron coincidencias de esos criterios. Se comprobaron con `git check-ignore --no-index` las reglas `.env`, `.p12`, `.pfx`, `.sqlite` y `.db` en los cuatro repositorios; `.env.example` permanece intencionalmente como excepción. Esta búsqueda limitada no detecta todas las clases de secretos, contenido de archivos grandes, imágenes ni datos personales. No se imprimieron valores de `.env` en el informe.

Acciones pendientes: revisión humana de cada archivo y ejemplo, escaneo de secretos con una herramienta especializada si está disponible, decisión explícita sobre fuentes y capturas, verificación de acceso de evaluadores, y solo entonces solicitar la autorización independiente para commit/push que exige el proyecto. Antes de cualquier integración futura, repetir `git status --short --branch`, `git ls-remote` y `git check-ignore`.
