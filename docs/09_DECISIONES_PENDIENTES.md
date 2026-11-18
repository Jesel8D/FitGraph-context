# Decisiones pendientes

| Cuestión | Opciones | Recomendación provisional / dependencia |
|---|---|---|
| Origen de los cuatro repositorios | Clonar remotos existentes; inicializar nuevos | Resuelto 18/11: remotos accesibles sin refs; Git local inicializado en main con origin. Reconsultar antes de publicar. |
| Nombre del plan | `PLAN_CODEX.md` no encontrado; instrucciones adjuntas disponibles | Confirmar si hay otro plan más reciente; esta etapa usa el adjunto autorizado. |
| Reutilización Neo4j | ZIP original, instancia histórica o 18 archivos del JSON | Archivos recuperados y ejecutados en instancia aislada 2A.5; el ZIP original y la instancia histórica no se verificaron. Falta acordar qué fuentes pueden compartirse. |
| Bloqueo de entorno 2A.5 | Docker Engine inaccesible; proyecto y volúmenes no verificables | Resuelto: servicios aislados activos; carga y pruebas por motor documentadas en resultados 2A.5. |
| Semillas de demostración | Reutilizar datos existentes; detener ante discrepancias | SQL crea sesión pendiente sin operación durable; Mongo omite ID existente sin comparar contenido. Validar conflictos y no tratar semillas como coordinación funcional. |
| Pruebas Mongo y prohibición de borrar datos | Script con eliminación de prueba; versión sin limpieza | Script corregido y ejecutado sin borrados; quedan dos documentos ficticios huérfanos identificados en la base. Definir gestión sin tocar datos existentes. |
| Auditoría histórica RI-04 | Mantener original; corregir consulta en copia | Original conservado; copia corregida en database y validada en semilla. Faltan más pruebas negativas de reglas del grafo. |
| Identidad SQL/grafo | Tabla de mapeo; usar claves externas | Implementado como columna SQL opcional única `id_usuario_grafo`; UUID internos. Mapeo U001 ficticio; revisar propiedad y cambios antes de escribir en Neo4j. |
| Persistencia y stack | PostgreSQL/MongoDB/Neo4j; Node/Express y React/Vite u otra | API Node.js/Express y frontend React/TypeScript/Vite implementados y probados localmente; confirmar selección con equipo. |
| Escrituras cruzadas | Registro durable con reintento; compensación; transacción distribuida | Servicio implementado y probado para creación/edición, límites y recuperación; faltan retención/cifrado del payload, reparación de errores terminales y pruebas de escala. |
| Sesión realizada sin planificación | Permitir con referencia opcional; exigir referencia | Referencia opcional para flexibilidad, pero demostración integrada debe usar una válida. |
| Edición y concurrencia | Versionado optimista; bloqueo | Versión Mongo y bloqueos SQL implementados, conflicto obsoleto y clave concurrente probados; pruebas de escala pendientes. |
| Alcance de seguridad | Usuarios ficticios sin login; autenticación | Definir autorización, privacidad y datos admitidos según entrega; nunca asumir seguridad clínica. |
| Orígenes del frontend | Proxy de desarrollo; CORS explícito | Vite usa proxy local a 127.0.0.1:3000; no se abre CORS. Política de despliegue pendiente. |
| Cierre de interfaz 2C.1 | Docker disponible; sin daemon | Resuelto: Docker recuperado, E2E real aprobado y ocho capturas locales registradas. |
| Requisitos académicos y fechas | Plan adjunto y PDF | Confirmar fecha/hora, autores y formato final del póster; localizar URL accesible para QR. |

## Riesgos y mitigación para entrega

| Riesgo | Consecuencia | Mitigación / estado |
|---|---|---|
| Scripts del grafo aún sin publicar | Una copia desde GitHub no reconstruye Neo4j mientras no existan commits. | G1 preparó copias y hashes; revisar autorización y validar instalación limpia después de publicar. |
| Remotos privados sin commits | Evaluador no dispone de una versión accesible. | Revisar inventario, acordar acceso y obtener autorización antes de commit/push; pendiente. |
| Sin autenticación ni autorización; payload durable sin retención/cifrado | No apto para datos personales ni servicio expuesto. | Mantener localhost y datos ficticios; diseño de seguridad pendiente. |
| Reglas de grafo mayormente lógicas | Restricciones de unicidad no garantizan todas las cardinalidades. | Presentar auditorías reales y límites; añadir negativas focalizadas con entorno seguro. |
| Rendimiento y accesibilidad con cobertura limitada | Resultados locales no generalizan a carga o todos los usuarios. | Declarar condiciones; ampliar mediciones y auditoría si se necesita. |
| Falta de autores, afiliación, fechas y QR confirmados | Póster incompleto o inaccesible. | Confirmar con el equipo y la organización antes de maquetar y enviar. |
