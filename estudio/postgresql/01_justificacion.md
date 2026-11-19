# PostgreSQL: justificación

Se implementó PostgreSQL porque FitGraph necesita identificar usuarios, registrar sesiones realizadas y conservar el estado de cada operación incluso si otra base falla. Estos datos tienen campos y reglas comunes que se benefician de un esquema relacional.

Una sesión pertenece a un usuario: la clave foránea impide registrar una sesión para un usuario inexistente en PostgreSQL. Otra relación vincula cada operación durable con su sesión. Estas reglas permiten seguir el entrenamiento y su proceso de escritura sin depender únicamente de comprobaciones en la aplicación.

Las transacciones permiten crear la sesión pendiente y su operación como una unidad dentro de PostgreSQL. Así, si esa transacción falla, no queda confirmada solo una de las dos filas. La operación conserva la información necesaria para reintentar la escritura de la bitácora en MongoDB. Esto no convierte a los dos motores en una sola transacción.

Las referencias a planificación del grafo son identificadores externos, no claves foráneas entre bases. PostgreSQL es adecuado para este papel por sus restricciones, transacciones y bloqueos; el detalle de las series y las conexiones deportivas se gestionan en los otros motores.

Fuente: [esquema SQL](../../../FitGraph-database/postgres/001_schema.sql) y [coordinador](../../../FitGraph-backend/src/services/coordinator.js).
