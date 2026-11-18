# Resultados de frontend — etapa 2C.1

Fecha: 18/11/2026. Estado: **etapa 2C.1 cerrada para el alcance académico local**. El recorrido E2E real y las ocho capturas se completaron al reanudarse Docker. No implica autenticación, despliegue público, pruebas de rendimiento ni edición de bitácoras en la interfaz.

## Reanudación y resultados reales

Docker Engine 29.9.3, contexto `desktop-linux`, con PostgreSQL saludable y MongoDB/Neo4j activos. Se ejecutaron `pg_isready` y `SELECT 1`, `mongosh` con `ping`, y `cypher-shell RETURN 1`: los tres devolvieron éxito. La API en `127.0.0.1:3000/health` informó los tres motores disponibles; Vite en `127.0.0.1:5173` respondió 200 y su proxy devolvió R001 con propietario U001. Los contenedores existentes no se recrearon.

| Verificación | Resultado real |
|---|---|
| `npm.cmd run build` | APROBADO: TypeScript y Vite compilaron. |
| `npm.cmd test` en frontend | APROBADO: 5/5 unitarias de cliente y componentes. |
| `npm.cmd test` en backend | APROBADO: 7/7 unitarias, incluida propiedad de rutina. |
| `npm.cmd run test:e2e` | APROBADO: 10/10; un recorrido real y nueve pruebas con respuestas simuladas para estados y errores. |
| `npx.cmd playwright test tests/e2e/real-flow.spec.ts` | APROBADO: 1/1 recorrido real adicional, para mejorar la captura del formulario. |
| Escritura de navegador | Selección de Ana demo, rutina R001/S001, ejercicio EX-01, una serie de 11 repeticiones, 23.5 kg y RIR 2. HTTP 201, estado `completada`; doble clic generó una sola solicitud. Historial y detalle mostraron la bitácora y la planificación. |
| Coherencia directa | Para la sesión `02566072-2c03-4b19-a848-1207e6d89fac`, SQL devolvió U001, S001, `completada` y una operación completada; Mongo devolvió exactamente una bitácora con el mismo UUID y serie; Neo4j devolvió una ruta U001 → R001 → S001 → EX-01. |
| Evidencias | Ocho PNG auténticos y un JSON de respuesta sanitizada en la carpeta local listada abajo; dimensiones y lectura de archivos verificadas, y capturas revisadas visualmente. |

La primera corrida tras recuperar Docker falló por un selector Playwright ambiguo (`Usuario seleccionado`) antes de enviar el formulario; se corrigió a un selector de textbox. La corrida completa siguiente pasó 10/10. Se repitió solo el recorrido real con el desplazamiento al inicio antes de capturar el formulario; pasó y produjo la carpeta definitiva. Estas dos corridas exitosas crearon las sesiones ficticias `e84a8a36-c718-4c5e-9419-59a3c1dfd448` y `02566072-2c03-4b19-a848-1207e6d89fac`, ambas conservadas. La prueba no borró datos ni volúmenes.

### Evidencias para ETEIA — 18/11/2026, datos ficticios

Carpeta local: `FitGraph-context/fuentes-locales/evidencias-2c1/2026-11-18T12-30-13-975Z-15fe4508/`. Está excluida de Git y no debe publicarse sin revisión. Las imágenes corresponden a una ejecución real con la API y los tres motores disponibles; los identificadores y observaciones son ficticios.

| Figura | Archivo | Funcionalidad demostrada |
|---|---|---|
| 01 | [Inicio](../evidencias/2c1/Figura_01_Inicio.png) | Panel y datos reales de la API para el usuario demo. |
| 02 | [Usuarios](../evidencias/2c1/Figura_02_Usuarios.png) | Consulta y selección del usuario ficticio. |
| 03 | [Rutinas](../evidencias/2c1/Figura_03_Rutinas.png) | Rutinas de grafo e identificación de propiedad. |
| 04 | [Ejercicios](../evidencias/2c1/Figura_04_Ejercicios.png) | Catálogo consultado mediante API. |
| 05 | [Registro](../evidencias/2c1/Figura_05_Registro.png) | Formulario ficticio antes de enviar. |
| 06 | [Confirmación](../evidencias/2c1/Figura_06_Confirmacion.png) | Confirmación posterior a HTTP 201. |
| 07 | [Historial](../evidencias/2c1/Figura_07_Historial.png) | Consulta del registro recién creado y estados. |
| 08 | [Detalle integrado](../evidencias/2c1/Figura_08_Detalle_integrado.png) | Datos de sesión, bitácora y planificación en una vista. |

La [respuesta sanitizada del backend](../evidencias/2c1/respuesta_backend_sin_credenciales.json) conserva HTTP 201, datos ficticios y resultado sin cabeceras, credenciales ni claves. Las capturas por sí solas no sustituyen los resultados de las pruebas ni demuestran rendimiento.

## Registro anterior — interrupción resuelta

## Entorno y resultados

Al inicio de esta etapa `docker info` respondió 29.9.3, los tres contenedores `fitgraph3-local` figuraban activos, y los servicios locales respondieron en `127.0.0.1:3000` y `127.0.0.1:5173`; el proxy de Vite devolvió la rutina R001 con propietario U001. Posteriormente el daemon dejó de responder y `/health` pasó a 503. No se reinicializaron servicios ni se alteraron volúmenes. Se solicitó al usuario reiniciar Docker Desktop.

| Comprobación | Resultado observado | Estado |
|---|---|---|
| `npm.cmd run build` | TypeScript y Vite compilaron. El módulo nativo Rollup fue bloqueado por la política del equipo; el reemplazo WASM oficial permitió compilar sin cambiar esa política. | APROBADO |
| `npm.cmd test` | 5 pruebas de cliente API y componentes aprobadas; red y respuestas simuladas. | APROBADO para unitarias |
| `npx.cmd playwright test tests/e2e/states.spec.ts` | 9 pruebas de navegación móvil, selección persistente, filtros, validación, red, HTTP, estados inciertos, doble clic, confirmación, versión y recorrido visual, con respuestas simuladas; no crean registros reales. | APROBADO para estados simulados |
| `npm.cmd run test:e2e` | En la primera tentativa falló por servicios no disponibles. | BLOQUEO HISTÓRICO, resuelto arriba |
| Capturas Figura 01–08 | Estaban pendientes en la primera tentativa. | BLOQUEO HISTÓRICO, resuelto arriba |

La primera ejecución de Vitest recogió accidentalmente pruebas Playwright; se limitó la búsqueda a `src/test`. También se corrigieron selectores ambiguos de la prueba, la pérdida visual de la confirmación al refrescar el historial, el mantenimiento de la clave ante respuestas inciertas y la selección accidental de rutinas sin propietario. La inspección visual con datos simulados fue solo QA; **no es evidencia del póster**.

## Pasos que estaban pendientes antes de la reanudación

1. Con Docker disponible y los contenedores originales activos, verificar `/health` y el proxy, ejecutar `npm.cmd run test:e2e` y corregir cualquier fallo.
2. Comprobar que el recorrido real creó exactamente una sesión ficticia, que su detalle corresponde al formulario y que existen las ocho capturas auténticas y la respuesta sanitizada.
3. Registrar las rutas y resultados reales en la bitácora, matriz y evidencia, y solo entonces marcar la etapa completa. No eliminar registros de prueba.

El frontend no expone edición de bitácoras; el control de versiones de PUT se probó en 2B, pero queda pendiente en interfaz. La API está limitada a localhost, no tiene autenticación, y Vite usa proxy local sin CORS abierto. Pendientes para el proyecto final: seguridad, pruebas de rendimiento, revisión del póster y confirmación de fechas y autores.
