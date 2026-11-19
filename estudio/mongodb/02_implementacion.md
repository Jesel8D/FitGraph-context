# MongoDB: implementación

La colección `bitacoras` guarda un documento por sesión. Cada documento tiene `sesion_id`, `version` y un arreglo `ejercicios`; puede incluir `observaciones`. Cada ejercicio contiene `id_ejercicio_grafo` y un arreglo `series`. Cada serie registra `numero`, `repeticiones`, `carga_kg` y `rir`, es decir, repeticiones en reserva.

El validador `$jsonSchema` es estricto: requiere los campos indicados, rechaza propiedades adicionales y comprueba tipos y rangos. Por ejemplo, exige números de serie y repeticiones enteros positivos, carga no negativa y RIR entre 0 y 10. El identificador de sesión sigue el formato UUID en minúsculas. La API añade límites para las cantidades de ejercicios y series; esos máximos no están definidos en el validador de la colección.

El índice único `uq_bitacoras_sesion_id` impide dos documentos con el mismo `sesion_id`. En un reintento de creación, el repositorio compara el contenido existente con el deseado: acepta una coincidencia y comunica conflicto si difiere.

La bitácora empieza en versión 1. Para editarla, la API exige la versión actual y el repositorio reemplaza el documento usando un filtro por sesión y versión; una versión obsoleta produce conflicto.

Fuentes: [validador e índice](../../../FitGraph-database/mongodb/001_crear_coleccion.js), [repositorio](../../../FitGraph-backend/src/repositories/mongo.js) y [contrato](../../docs/05_CONTRATOS_API.md).
