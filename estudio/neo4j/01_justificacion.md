# Neo4j: justificación

Neo4j permite representar la planificación y el conocimiento deportivo como nodos conectados por relaciones con nombre. En FitGraph, un `Usuario` posee una `Rutina`; esta contiene una `Sesion` planificada, que programa un `EjercicioProgramado` vinculado a un `Ejercicio`. Los ejercicios también se conectan con músculos, patrones, objetivos y equipamiento.

Esta representación hace explícito el camino que se desea consultar. Por ejemplo, desde una rutina se pueden recorrer sus sesiones y ejercicios programados; desde un ejercicio se pueden identificar los músculos que trabaja. Cypher expresa esos recorridos con patrones de nodos y relaciones cercanos al modelo del dominio.

El grafo también ayuda a comprobar si existe un ejercicio y si una sesión planificada pertenece al usuario asociado. La sesión `Sesion` de Neo4j representa planificación; no demuestra que se haya realizado. La ejecución se registra en PostgreSQL y su detalle en MongoDB.

La ventaja explicada es de representación y consulta de información conectada. No se ha demostrado que Neo4j sea siempre más rápido que PostgreSQL para estas consultas.

Fuentes: [modelo 2.2](../../../FitGraph-database/neo4j/modelo-2.2/README.md) y [repositorio de grafo](../../../FitGraph-backend/src/repositories/graph.js).
