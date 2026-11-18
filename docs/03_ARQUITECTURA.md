# Arquitectura de integración

Estado: frontend React/TypeScript/Vite y API integrada con las tres bases, probados mediante un recorrido real en entorno aislado según [validación 2C.1](15_RESULTADOS_FRONTEND_2C1.md). La API usa Node.js + JavaScript + Express. No hay autenticación ni despliegue público.

```mermaid
flowchart LR
  UI[Frontend: React + TypeScript + Vite] --> API[API: Node.js + JavaScript + Express]
  API --> S[Servicios de validación y coordinación]
  S --> R1[Repositorio relacional]
  S --> R2[Repositorio documental]
  S --> R3[Repositorio de grafo]
  R1 --> PG[(PostgreSQL)]
  R2 --> MG[(MongoDB)]
  R3 --> NG[(Neo4j 2.2)]
```

PostgreSQL mantiene usuarios, sesiones realizadas, estados y control de coordinación; MongoDB el detalle anidado y variable de bitácoras; Neo4j conserva conocimiento deportivo y planificación. El frontend implementado consume solo la API, sin credenciales de bases. Los repositorios encapsulan drivers y consultas parametrizadas. [Matriz, IDs y fallos](04_PROPIEDAD_Y_CONSISTENCIA.md).

## Comparación cualitativa del stack

Esta matriz explica la elección implementada, sin presentar pruebas comparativas entre productos ni afirmar superioridad general. La guía exige tres paradigmas y el equipo debe revisar la decisión.

| Necesidad | Elección implementada | Alternativa y compromiso |
|---|---|---|
| Referencias y estados transaccionales | PostgreSQL 16: FK, restricciones, transacciones y bloqueos para usuario/sesión/operación. | Otra base relacional podría cumplir; poner todo el detalle y las relaciones del grafo en tablas exige otro diseño. |
| Detalle anidado y versionado | MongoDB 7: documento de bitácora por sesión, validador y actualización por versión. | JSONB SQL reduciría coordinación entre motores, pero no demostraría el modelo documental separado requerido. |
| Consultar relaciones deportivas y planificación | Neo4j Community y Cypher: etiquetas, recorridos y trabajo histórico recuperado. | Tablas relacionales con joins son posibles; requerirían rediseñar las consultas de relaciones. |
| Coordinación e interfaz | Node.js/Express con drivers y React/TypeScript/Vite mediante proxy local. | Un stack alternativo podría resolverlo; se eligió este conjunto para una API modular y una interfaz web ya implementadas, sin comparación experimental. |

La separación introduce fallos parciales, duplicación temporal del payload y dependencia de tres servicios; el protocolo durable reduce riesgos concretos, pero no proporciona una transacción distribuida ni seguridad para datos reales.

## Flujos implementados en API

1. Explorar rutina: interfaz → API → Neo4j → rutina, sesiones planificadas y ejercicios. Sin escribir en el grafo.
2. Registrar ejecución: validar usuario, referencia de planificación opcional, datos y clave idempotente; crear sesión SQL en estado pendiente con información recuperable del trabajo; insertar documento Mongo; confirmar estado SQL solo tras verificar el documento. Si falla cualquier paso, responder según [política de consistencia](04_PROPIEDAD_Y_CONSISTENCIA.md), nunca éxito completo.
3. Vista integrada: consultar sesión y usuario SQL, bitácora Mongo y sesión o rutina planificada Neo4j mediante referencias explícitas; distinguir datos ausentes y motores no disponibles. No inferir que `Sesion` en Neo4j es una sesión realizada.

El histórico usa Neo4j Community `neo4j:2026.10.2`, Compose, Browser en `localhost:7474` y Bolt en `localhost:7687` en Kubuntu; esos datos no prueban instalación aquí. Reutilizar solo después de revisar paquete, credenciales y estado; no resembrar ni migrar sin plan. Detalles y decisiones de stack en [pendientes](09_DECISIONES_PENDIENTES.md).
