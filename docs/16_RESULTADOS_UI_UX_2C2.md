# Refinamiento UI/UX — etapa 2C.2

Fecha: 18/11/2026. Estado: **cerrada para el alcance académico local**, con las limitaciones indicadas. Se conservaron la API, los datos y las evidencias de 2C.1; no se modificaron los esquemas ni el grafo histórico.

## Auditoría previa

Se revisaron las seis pantallas en Chromium con el frontend, API y tres contenedores locales disponibles, y se inspeccionaron los componentes y estilos. Prioridades observadas:

1. **Alta:** la navegación horizontal móvil mostraba solo parte de las secciones; el botón flotante de registro podía cubrir el formulario.
2. **Alta:** la cabecera mostraba un indicador técnico permanente y algunos errores exponían nombres de infraestructura o mensajes crudos. Los fallos reales necesitan continuar siendo visibles.
3. **Media:** texto secundario pequeño, foco no siempre visible en selectores y búsqueda, y ausencia de mensajes de validación junto a algunos campos.
4. **Media:** detalles de tarjetas, espaciados, textos largos y estados interactivos podían ser más consistentes. Antes de los cambios no se detectó desbordamiento horizontal global en las seis pantallas comprobadas a 390 px.

## Cambios

- La navegación móvil ahora dispone las seis secciones en dos filas sin botón flotante superpuesto. La sección activa conserva `aria-current`; los controles tienen estados de foco y movimiento reducido.
- Se añadieron tokens CSS para superficies, texto, bordes, espaciado, radios, foco y transiciones; se ajustaron legibilidad, tarjetas, tablas, textos largos y controles manteniendo la identidad oscura y verde existente.
- Se retiraron el indicador decorativo «API conectada» y textos de infraestructura de las vistas principales. Continúan la consulta técnica de salud y la presentación de errores, con mensajes comprensibles. No se muestran estadísticas ficticias: los recuentos proceden de las respuestas disponibles.
- El formulario distingue envío, pendiente y confirmación. Los campos inválidos muestran mensajes cercanos asociados mediante atributos accesibles. La idempotencia, la solicitud conservada ante incertidumbre y la prevención de doble envío se mantienen; no se alteró la coordinación del backend.
- Se conserva la distinción entre planificación y sesión realizada, la selección académica sin autenticación, y las rutinas sin propietario como catálogo. La edición de bitácora no se añadió.

## Pruebas y resultados

| Comando o comprobación | Resultado observado |
|---|---|
| `docker info` y `docker ps` | Engine 29.9.3; contenedores existentes `fitgraph3-local` activos, PostgreSQL saludable y puertos publicados en localhost. |
| `GET http://127.0.0.1:3000/health` | Tres motores `disponible`; frontend y proxy locales respondieron. |
| `npm.cmd run build` en frontend | APROBADO, TypeScript y Vite. |
| `npm.cmd test` en frontend | APROBADO, 5/5 pruebas unitarias. |
| `npm.cmd test` en backend | APROBADO, 7/7 pruebas unitarias. |
| `npm.cmd run test:e2e` | APROBADO, 12/12: **un recorrido real** y 11 pruebas con respuestas simuladas, incluidas validación, envío, incertidumbre, doble clic y navegación. |
| `npx.cmd playwright test tests/e2e/states.spec.ts` tras ajustar el buscador | APROBADO, 11/11 con respuestas simuladas; la compilación también se repitió correctamente. |
| Chromium en 320, 390, 768 y 1440 px | Se recorrieron las seis pantallas con respuestas reales; no se observó desbordamiento horizontal global. La prueba automatizada también comprobó visibilidad de las seis opciones y sección activa con datos simulados. No es una auditoría completa de accesibilidad ni de todos los dispositivos. |
| Consistencia directa de la primera corrida | PostgreSQL: sesión `d3b013db-241e-4218-b4dc-f2674b9b12b8`, `completada`, S001 y una operación completada; MongoDB: EX-01 con 11 repeticiones, 23.5 kg y RIR 2; Neo4j: una ruta U001 → R001 → S001 → EX-01. |

En una consulta de comprobación SQL se escribió inicialmente el nombre de tabla `operaciones`, que no existe; el motor rechazó la consulta sin modificar datos. La consulta corregida a `operaciones_persistencia` devolvió el resultado anterior. Las dos corridas reales satisfactorias crearon las sesiones ficticias `d3b013db-241e-4218-b4dc-f2674b9b12b8` y `49eb6a9b-66bd-4bcb-b79f-9791352333aa`; ambas se conservan. La segunda ejecución confirmó por API la creación y el detalle integrado, y produjo la serie final de capturas.

## Evidencias nuevas

Capturas auténticas de la segunda corrida, en `fuentes-locales/evidencias-2c2/2026-11-18T12-42-49-739Z-c1b370e1/`, carpeta excluida de Git. Revisar antes de compartir; los usuarios y datos son ficticios.

1. [Inicio](../evidencias/2c2/Figura_01_Inicio.png)
2. [Usuarios](../evidencias/2c2/Figura_02_Usuarios.png)
3. [Rutinas](../evidencias/2c2/Figura_03_Rutinas.png)
4. [Ejercicios](../evidencias/2c2/Figura_04_Ejercicios_ajustada.png)
5. [Registro](../evidencias/2c2/Figura_05_Registro.png)
6. [Confirmación](../evidencias/2c2/Figura_06_Confirmacion.png)
7. [Historial](../evidencias/2c2/Figura_07_Historial.png)
8. [Detalle integrado](../evidencias/2c2/Figura_08_Detalle_integrado.png)

La figura 04 enlazada se volvió a capturar con la API real tras corregir el borde duplicado del buscador; la captura previa se conserva. También se guardaron capturas responsive de [móvil 390 px](../evidencias/2c2/Responsive_390_Registro.png) y [tablet 768 px](../evidencias/2c2/Responsive_768_Registro.png) de la primera corrida. Las ocho figuras originales de [2C.1](15_RESULTADOS_FRONTEND_2C1.md) permanecen separadas y sin sobrescribir.

## Límites y próximos pasos

El proyecto sigue siendo una demostración local sin autenticación ni autorización, con datos ficticios y hasta 100 registros en las listas. Los estados de fallo y recuperación se probaron con respuestas simuladas durante 2C.2; las pruebas reales de fallo de Mongo corresponden a 2B. No se han realizado una auditoría formal de contraste con todas las combinaciones, lectores de pantalla, pruebas de rendimiento, revisión académica ni despliegue. Pendientes: revisión de accesibilidad y seguridad, póster y entregables; no afirmar validación clínica.
