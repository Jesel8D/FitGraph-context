# ADR-001 — Distribución de datos

Fecha: 2026-11-18. Estado: **adoptada provisionalmente**: modelos y flujo integrado ejecutados en entorno aislado; validación del equipo y seguridad de producción pendientes.

## Contexto

El proyecto requiere integrar registros transaccionales, detalle variable de entrenamientos y relaciones deportivas. El grafo aislado contiene usuarios y planificación ficticios; el flujo integrado actual se documenta en [resultados 2C.2](../docs/16_RESULTADOS_UI_UX_2C2.md).

## Decisión propuesta

Usar PostgreSQL como dueño de usuarios y sesiones realizadas; MongoDB para detalle anidado de bitácoras; Neo4j para conocimiento y sesiones planificadas. La API coordina; las referencias entre motores son explícitas y los fallos parciales se registran y concilian según [matriz](../docs/04_PROPIEDAD_Y_CONSISTENCIA.md). Mantener nodos históricos y definir una correspondencia de identidad antes de cambiarlos.

## Alternativas y consecuencias

Una sola base simplifica operaciones pero incumple la finalidad académica de demostrar tres modelos. Duplicar todos los datos en cada motor crea sincronización innecesaria; separar únicamente por tecnología sin caso funcional no justifica su uso. La distribución da responsabilidades claras y conserva consultas de grafo, pero añade complejidad de disponibilidad y coordinación; no ofrece atomicidad distribuida. Hay reintentos durables y validación de referencias probados para los casos documentados; faltan controles para uso real y revisión del equipo.
