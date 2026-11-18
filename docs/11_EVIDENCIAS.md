# Registro de evidencias

| ID | Fecha | Evidencia y procedencia | Resultado y límites |
|---|---|---|---|
| E-01 | 18/11/2026 | Inspección local mediante PowerShell y Git | Las cuatro carpetas estaban vacías y Git no reconoció repositorios. No hay captura archivada; resultado de comandos de esta sesión. |
| E-02 | 18/11/2026 | SHA-256 de los 18 archivos embebidos, comparados con manifiesto del JSON local | Coinciden; confirma recuperación respecto al JSON, no ejecución ni autenticidad independiente del ZIP. |
| E-03 | 18/11/2026 | Verificación local con Python de enlaces y archivos de instrucciones | 23 Markdown de trabajo, cero enlaces locales rotos y copias AGENTS raíz idénticas; no verifica implementación funcional. |
| E-04 | 18/11/2026 | `gh api` y `git ls-remote` | Cuatro remotos privados accesibles, sin referencias, rama predeterminada main; Git local creado sin commits. |
| E-05 | 18/11/2026 | `docker compose ... config --quiet`, `node --check`, `node tests/contratos_estaticos.cjs` | Configuración Compose y sintaxis JS válidas; contrato estático pasa tras corrección del arnés. No prueba motores ni integración. |
| E-06 | 18/11/2026 | `docker info`, `Get-NetTCPConnection`, `docker compose ... config`, SHA-256 y revisión textual | Docker inaccesible; puertos libres en la comprobación; configuración y hashes revisados. Ver [comandos y límites](12_VALIDACION_PERSISTENCIA_2A5.md). Sin ejecución de bases ni capturas. |
| E-07 | 18/11/2026 | Pruebas reales SQL/Mongo, Cypher en `fuentes-locales/evidencias-2a5/` y [resultados](13_RESULTADOS_PERSISTENCIA_2A5.md) | Tres motores aislados; C-01–C-05 y auditoría ejecutadas. La auditoría original RI-04 tuvo falsos positivos; copia corregida sin infracciones observadas. Sin integración de backend. |
| E-08 | 18/11/2026 | `npm.cmd test`, `npm.cmd run test:integration` y [resultados](14_RESULTADOS_BACKEND_2B.md) | Flujo real API SQL/Mongo/Neo4j, idempotencia y recuperación tras fallo real Mongo; fallo SQL inyectado. No hay capturas ni frontend. |
| E-09 | 18/11/2026 | `npm.cmd run build`, `npm.cmd test`, Playwright con respuestas simuladas | Compilación y estados visuales probados; en esa primera tentativa aún no había recorrido real ni capturas de póster. Véase [2C.1](15_RESULTADOS_FRONTEND_2C1.md). |
| E-10 | 18/11/2026 | [Ocho capturas reales y respuesta sanitizada](15_RESULTADOS_FRONTEND_2C1.md) | Recorrido completo de usuario, rutina, ejercicio, registro, historial y detalle; sesión verificada directamente en los tres motores. Imágenes locales ignoradas; revisar antes de compartir. |
| E-11 | 18/11/2026 | [Nueva serie 2C.2 y capturas responsive](16_RESULTADOS_UI_UX_2C2.md) | Recorrido real repetido tras el refinamiento, con capturas separadas y pruebas de estados simuladas identificadas. Datos ficticios; revisar antes de compartir. |
| E-12 | 18/11/2026 | [Verificación final 2D](19_AUDITORIA_ACADEMICA_2D.md) y `fuentes-locales/evidencias-2c2/2026-11-18T12-46-29-261Z-55e061c3/` | E2E real posterior al último ajuste visual, ocho capturas nuevas y respuesta sanitizada; consultas directas y tiempos de lectura documentados. No se repitió la caída real Mongo de 2B. |
| E-H01 | Hasta 12/11/2026, según JSON | El JSON refiere salidas y capturas históricas de Neo4j | 37 nodos, 60 relaciones, 10 etiquetas, 12 tipos y 14 restricciones reportadas; archivos de capturas originales no disponibles aquí, no verificado actualmente. |

Las series de frontend están registradas en E-10 y E-11. Pendientes: capturas adicionales de consultas C-01 a C-05, auditoría, fallos y medición. Registrar ruta, fecha, versión, datos y procedimiento al obtener cada una; revisar secretos y datos personales antes de compartir.

G1 preparó un [manifiesto de 24 capturas seleccionadas](22_MANIFIESTO_EVIDENCIAS_G1.md), con revisión visual de la serie final 2D y SHA-256. Los archivos permanecen locales e ignorados; el manifiesto no es un respaldo externo ni autorización de publicación.
