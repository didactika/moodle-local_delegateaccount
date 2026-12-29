---
id: UC-016
name: syncDelegations
title: Sincronizar delegaciones con otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sincronizar delegaciones con otro sistema — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/syncDelegations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/syncDelegations/README.md) | [Implementación](../../../implementation/use-cases/syncDelegations/README.md) | [Pruebas](../../../implementation/use-cases/syncDelegations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/syncDelegations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| WebService | frontera | Donde Moodle o el cron lo inicia. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| ActivityRecordController | control | Lee la actividad de una delegación del registro de Moodle. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Usuario autorizado | entidad | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. |
| Registro de actividad | entidad | Un evento del registro de Moodle hecho por el usuario autorizado en la cuenta delegada. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkPermission` falla. |
| A2 | `checkPage` falla. |
| A3 | `findCurrent` la devuelve. |
| A4 | `checkConfirmed` falla. |

## Colaboración

![Colaboración](./collaboration.svg)
