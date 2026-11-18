# Problema, requisitos y MVP

## Problema y objetivo

Una persona necesita consultar entrenamientos y registrar lo que realizó sin perder el vínculo entre una rutina planificada, sus ejercicios y los detalles variables de cada sesión. FitGraph propone reunir esa información en una aplicación académica con datos ficticios. Objetivo: consultar rutinas y registrar y recuperar una sesión realizada, enlazada con su planificación y su detalle, con trazabilidad entre tres modelos.

Actores propuestos: usuario de demostración que consulta rutinas y registra entrenamiento; responsable del proyecto que prepara datos, comprueba integridad y documenta resultados. No se presupone autenticación operativa ni usuarios reales.

## Funcionales propuestos y criterios originales

| ID | Prioridad | Función | Criterio original de aceptación |
|---|---|---|---|
| F01 | Alta | Crear y consultar usuarios ficticios | Identificador único y validación de datos; UUID y mapeo de grafo duplicados rechazados. El alias no tiene restricción de unicidad. |
| F02 | Alta | Consultar rutinas y sesiones planificadas | API devuelve identificadores y ejercicios recuperados de Neo4j. |
| F03 | Alta | Consultar ejercicio y sus relaciones | Presenta músculos, patrón o equipo consultados realmente. |
| F04 | Alta | Registrar sesión realizada y detalle | SQL registra sesión/estado y MongoDB bitácora referenciada; fallo parcial visible. |
| F05 | Alta | Consultar bitácora | Devuelve registro SQL y documento correspondiente o estado incompleto explícito. |
| F06 | Alta | Lectura integrada de tres motores | Vista combina usuario y sesión SQL, series MongoDB y planificación Neo4j por IDs válidos. |
| F07 | Media | Editar bitácora | Cambios validados, identificador estable y resultado persistido; conflicto controlado. |
| F08 | Media | Consultar disponibilidad de motores | Estado individual real y error diferenciado por motor. |
| F09 | Media | Exponer faltantes de equipo planificado | Consulta con parámetros, caso sin entorno distinguido de compatible. |
| F10 | Media | Gestionar estado de sesión | Transiciones documentadas; no presentar como completa una escritura parcial. |

Estos criterios originales no implican que cada función esté completamente implementada. La API y el flujo de consulta/registro integrados se probaron localmente; la edición de bitácoras existe en API pero no en interfaz, y C-05 se ejecutó como consulta de grafo con ejemplos literales, no como una función expuesta al usuario. Véanse [catálogo](18_CATALOGO_OPERACIONES.md) y [auditoría](19_AUDITORIA_ACADEMICA_2D.md). La especificación original más amplia se conserva en el JSON local; no trasladar sus 49 RF como promesas del MVP.

## No funcionales propuestos

Reproducibilidad de instalación y datos ficticios; consultas parametrizadas; secretos fuera del código; validación de entradas y errores; separación por motor; integridad referencial SQL y validación documental; reintentos idempotentes y conciliación; trazabilidad de pruebas; interfaz accesible y comprensible; medición básica de latencia con entorno y tamaño de datos declarados. Metas numéricas, concurrencia, autenticación y política de retención están pendientes.

Exclusiones: prescripción clínica, diagnóstico, garantías de seguridad, IA, generación avanzada y recomendaciones médicas; tampoco se afirma una capacidad de análisis de rendimiento validada.
