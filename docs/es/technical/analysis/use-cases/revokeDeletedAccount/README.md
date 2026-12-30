---
id: UC-019
name: revokeDeletedAccount
title: Revocar las delegaciones de una cuenta eliminada
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revocar las delegaciones de una cuenta eliminada — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDeletedAccount/README.md) | **Análisis** | [Diseño](../../../design/use-cases/revokeDeletedAccount/README.md) | [Implementación](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Pruebas](../../../implementation/use-cases/revokeDeletedAccount/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/revokeDeletedAccount/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| AccountDeleted | frontera | Donde Moodle o el cron lo inicia. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `findOwn` no devuelve ninguna. |
| A2 | `isInstalled` es falso. |

## Colaboración

![Colaboración](./collaboration.svg)
