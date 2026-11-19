# MongoDB: justificación

Se eligió MongoDB porque una bitácora reúne naturalmente los ejercicios realizados en una sesión y las series de cada ejercicio. Un documento permite guardar ese conjunto anidado y recuperarlo mediante el identificador de la sesión.

Los entrenamientos pueden tener distintas cantidades de ejercicios y series. La estructura documental admite esa variación sin crear una columna por cada serie. Aun así, flexibilidad no significa ausencia de reglas: FitGraph define un validador que exige campos, tipos y rangos para los documentos.

MongoDB complementa a PostgreSQL. El documento conserva el detalle de ejecución, mientras PostgreSQL mantiene el usuario, la sesión y el seguimiento durable de la operación. Ambos comparten `sesion_id`, pero esa referencia no es una clave foránea entre motores. La aplicación debe coordinar las escrituras y detectar inconsistencias.

La elección facilita mostrar el paradigma documental en el proyecto académico; también introduce coordinación adicional que no existiría de la misma forma con un único motor.

Fuentes: [colección y validador](../../../FitGraph-database/mongodb/001_crear_coleccion.js) y [propiedad y consistencia](../../docs/04_PROPIEDAD_Y_CONSISTENCIA.md).
