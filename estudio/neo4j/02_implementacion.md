# Neo4j: implementación

El modelo FitGraph 2.2 integrado contiene diez etiquetas: `Usuario`, `Objetivo`, `Ejercicio`, `GrupoMuscular`, `PatronMovimiento`, `Equipamiento`, `EntornoEntrenamiento`, `Rutina`, `Sesion` y `EjercicioProgramado`. La última distingue el ejercicio del catálogo de su programación en una sesión.

Los doce tipos de relación son `TIENE_OBJETIVO`, `TIENE_ENTORNO`, `DISPONE_DE`, `POSEE_RUTINA`, `CONTIENE_SESION`, `SE_REALIZA_EN`, `PROGRAMA`, `REFERENCIA`, `TRABAJA`, `SIGUE_PATRON`, `REQUIERE` y `CONTRIBUYE_A`. Hay 14 restricciones de unicidad: una por identificador de cada etiqueta y cuatro para nombres de objetivo, grupo muscular, patrón y equipamiento. La unicidad no obliga a que exista la propiedad ni garantiza todas las cardinalidades.

Las consultas del paquete ilustran recorridos concretos:

- **C-01:** ejercicios activos por músculo y patrón.
- **C-02:** ejercicios compatibles con objetivos, nivel y equipo de un entorno.
- **C-03:** candidatos alternativos por patrón, músculo principal y equipo; no valida seguridad clínica.
- **C-04:** rutina, sesiones, ejercicios programados y músculos.
- **C-05:** compatibilidad de equipo y casos sin entorno evaluable.

El backend usa consultas propias de lectura para catálogo, detalle de rutina y planificación, y para validar referencias; no ejecuta directamente C-01 a C-05 como rutas API. La ejecución de estas consultas en el entorno aislado se documentó en [resultados 2A.5](../../docs/13_RESULTADOS_PERSISTENCIA_2A5.md).

Fuentes: [esquema](../../../FitGraph-database/neo4j/modelo-2.2/cypher/01_schema.cypher), [consultas](../../../FitGraph-database/neo4j/modelo-2.2/cypher/consultas/) y [repositorio](../../../FitGraph-backend/src/repositories/graph.js).
