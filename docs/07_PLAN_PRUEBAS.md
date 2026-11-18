# Plan y matriz de pruebas

Etapa 2A.5: pruebas por motor ejecutadas en contenedores aislados, con resultados en [matriz 2A.5](13_RESULTADOS_PERSISTENCIA_2A5.md). Etapa 2B: INT-01 a INT-05 se probaron con los límites indicados abajo y en [resultados 2B](14_RESULTADOS_BACKEND_2B.md). Las pruebas Mongo conservan los documentos ficticios creados.

En etapa 2A se añadieron `postgres/004_pruebas.sql` y `mongodb/004_pruebas.js`; la ejecución real ocurrió al reanudar 2A.5. La prueba estática de Node comprueba estructura JS y coherencia básica de semillas, no funcionalidad real de MongoDB. La validación de configuración Compose no equivale a conectividad, que posteriormente se comprobó mediante las pruebas de motor.

Registrar fecha, versión/commit si existe, entorno, preparación, datos ficticios, comando o pasos, esperado, observado, evidencia y resultado. No afirmar aprobación antes de ejecutar. Usar entorno aislado; no alterar volúmenes históricos. Obtener autorización adecuada antes de acciones sobre servicios existentes.

| ID | Alcance y caso | Resultado esperado | Estado |
|---|---|---|---|
| PG-01 | Usuario válido, ID único y sesión con FK válida | Persisten; FK ausente y duplicado rechazados. | APROBADO para casos del script. |
| PG-02 | Transacción SQL y rollback | Datos de pruebas ausentes después de rollback. | APROBADO; fallo externo durante transacción no simulado. |
| MG-01 | Bitácora con series válidas e inválidas | Validador acepta/rechaza según contrato. | APROBADO para casos ejecutados. |
| MG-02 | Repetir `sesion_id` y consultar documento | Índice único impide duplicado, consulta recupera el correcto. | APROBADO. |
| NG-01 | Conectividad, restricciones, conteos y revisión de tipos | Resultados registrados sin asumir conteos históricos. | APROBADO en instancia nueva. |
| NG-02 | Auditoría y negativa de unicidad en entorno aislado | Incumplimientos reportados; duplicado rechazado; sin mutar instancia histórica. | Auditoría original FALLIDA por falsos positivos; copia corregida APROBADA en la semilla; negativa APROBADA. |
| NG-03 | C-01 a C-05 con parámetros y datos conocidos | Contrastar resultados efectivos con esperados y evidenciar. | APROBADO para datos semilla. |
| INT-01 | Health de cada motor disponible e indisponible | Estado individual real, sin credenciales. | APROBADO: tres disponibles y Mongo detenido; falta caída individual PG/Neo4j. |
| INT-02 | Usuario + sesión SQL, bitácora Mongo y planificación Neo4j | Vista combinada correcta con IDs relacionados. | APROBADO mediante API. |
| INT-03 | Mongo falla o resultado incierto tras SQL | Operación pendiente durable, respuesta sin éxito completo. | APROBADO con Mongo detenido; recuperación en proceso nuevo. |
| INT-04 | Mongo aplicado pero confirmación SQL falla | Reintento/conciliación finaliza sin duplicar ni ocultar discrepancia. | APROBADO con fallo SQL inyectado. |
| INT-05 | Repetición simultánea misma clave y cambio de payload | Mismo resultado para iguales; conflicto para distintos. | APROBADO mediante API. |
| UI-01 | Navegar rutina y registrar/consultar sesión | La interfaz refleja respuesta y errores reales de API. | APROBADO: recorrido real completo; errores y pendientes con respuestas simuladas, claramente diferenciados. |
| UI-02 | Regresión visual, envío y navegación responsive 2C.2 | Seis pantallas, validaciones, estados, registro sin duplicación y ausencia de desbordamiento horizontal global en anchuras comprobadas. | APROBADO: 12/12 Playwright, una real y 11 simuladas; 320/390/768/1440 px. No es auditoría integral de accesibilidad. [Detalle](16_RESULTADOS_UI_UX_2C2.md). |
| PERF-01 | Medir flujos prioritarios repetidos | Registrar hardware, motores, volumen, concurrencia, tiempos y método; no inventar umbral. | PARCIAL: 10 lecturas secuenciales por ruta en 2D, condiciones y tiempos en [informe](19_AUDITORIA_ACADEMICA_2D.md); escritura, carga y concurrencia pendientes. |

Consultas históricas ejecutadas en instancia aislada: C-01 ejercicio por músculo y patrón; C-02 candidatos por objetivo, nivel y equipo del entorno; C-03 alternativas candidatas por patrón/músculo/equipo; C-04 ejercicios programados y músculos de rutina; C-05 equipo faltante y sesión no evaluable. C-03 no evalúa seguridad clínica. Datos semilla ficticios, sin cambios en la base histórica.
