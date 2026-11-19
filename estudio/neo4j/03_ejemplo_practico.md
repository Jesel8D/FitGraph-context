# Neo4j: navegar una rutina

Para conocer los ejercicios planificados en la rutina ficticia `R001`, se recorre la relación desde la rutina hasta sus sesiones y, después, desde cada sesión hasta la programación y el ejercicio del catálogo:

```cypher
MATCH (r:Rutina {id_rutina: 'R001'})-[:CONTIENE_SESION]->(s:Sesion)
MATCH (s)-[:PROGRAMA]->(ep:EjercicioProgramado)-[:REFERENCIA]->(e:Ejercicio)
RETURN s.orden AS sesion_orden, s.nombre AS sesion,
       ep.orden AS ejercicio_orden, e.nombre AS ejercicio
ORDER BY sesion_orden, ejercicio_orden;
```

Cada fila representa un ejercicio programado dentro de una sesión. La programación intermedia permite distinguir el ejercicio del catálogo de su aparición concreta en el plan. La consulta usa el mismo recorrido que C-04, sin añadir el músculo para mantener el ejemplo breve.

Este resultado describe lo planificado, no las series realizadas. Para conocer la ejecución se necesita consultar la sesión realizada y su bitácora en los otros motores.

Fuente: [consulta C-04](../../../FitGraph-database/neo4j/modelo-2.2/cypher/consultas/C04_rutina_sesiones_musculos.cypher).
