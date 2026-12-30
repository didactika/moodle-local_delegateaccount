---
id: UC-004
name: revokeDelegations
title: Revocar delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revocar delegaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDelegations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/revokeDelegations/README.md) | [Implementación](../../../implementation/use-cases/revokeDelegations/README.md) | [Pruebas](../../../implementation/use-cases/revokeDelegations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/revokeDelegations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| RevokeDelegationsView | frontera | La página que usa el actor. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| NotificationController | control | Escribe y envía los mensajes de una delegación. |
| Límites del sitio | entidad | Los ajustes que acotan las delegaciones del sitio. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista no envía nada. |
| A2 | `checkLimits` devuelve el límite. |
| A3 | `findCurrent` la omite. |

## Colaboración

![Colaboración](./collaboration.svg)
