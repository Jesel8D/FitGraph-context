# MongoDB: ejemplo de bitácora

Una sesión puede contener varios ejercicios y cada uno varias series. Este documento ficticio muestra la forma almacenada; MongoDB agrega su propio `_id`:

```json
{
  "sesion_id": "11111111-1111-4111-8111-111111111111",
  "version": 1,
  "ejercicios": [
    {
      "id_ejercicio_grafo": "EX-01",
      "series": [
        {"numero": 1, "repeticiones": 10, "carga_kg": 12, "rir": 2},
        {"numero": 2, "repeticiones": 8, "carga_kg": 12, "rir": 1}
      ]
    },
    {
      "id_ejercicio_grafo": "EX-02",
      "series": [
        {"numero": 1, "repeticiones": 12, "carga_kg": 0, "rir": 2}
      ]
    }
  ],
  "observaciones": "Sesión de ejemplo"
}
```

Los identificadores `EX-01` y `EX-02` existen en la semilla del grafo; el UUID y los resultados son ficticios. El documento reúne el detalle de la ejecución sin fijar una cantidad de series por ejercicio. Su `sesion_id` permite asociarlo con la sesión realizada en PostgreSQL.

Fuentes: [esquema documental](../../../FitGraph-database/mongodb/001_crear_coleccion.js) y [datos de ejemplo del grafo](../../../FitGraph-database/neo4j/modelo-2.2/cypher/02_datos_demo.cypher).
