---
id: UC-006
name: editDelegations
title: Editar el periodo de delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Editar el periodo de delegaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDelegations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/editDelegations/README.md) | [Implementación](../../../implementation/use-cases/editDelegations/README.md) | [Pruebas](../../../implementation/use-cases/editDelegations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/editDelegations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| EditDelegationsView | frontera | La página que usa el actor. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| Límites del sitio | entidad | Los ajustes que acotan las delegaciones del sitio. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkPeriod` o `checkLimits` devuelve el motivo. |
| A2 | `findCurrent` devuelve menos. |
| A3 | `checkLimits` la cuenta. |

## Colaboración

![Colaboración](./collaboration.svg)
