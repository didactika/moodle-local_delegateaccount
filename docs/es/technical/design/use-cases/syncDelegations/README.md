---
id: UC-016
name: syncDelegations
title: Sincronizar delegaciones con otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sincronizar delegaciones con otro sistema — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/syncDelegations/README.md) | [Análisis](../../../analysis/use-cases/syncDelegations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/syncDelegations/README.md) | [Pruebas](../../../implementation/use-cases/syncDelegations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/syncDelegations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `services` | declaración | `db/services.php:167` |
| `delegation_service::require_permission` | método | `classes/external/delegation_service.php:46` |
| `get_delegations::execute` | servicio web | `classes/external/get_delegations.php:57` |
| `create_delegations::execute` | servicio web | `classes/external/create_delegations.php:69` |
| `update_delegations::execute` | servicio web | `classes/external/update_delegations.php:67` |
| `get_delegation_activity::execute` | servicio web | `classes/external/get_delegation_activity.php:64` |
| `get_real_users_for_delegated_accounts::execute` | servicio web | `classes/external/get_real_users_for_delegated_accounts.php:58` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_get_delegations` | `page`, `perpage`, `status`, `search` | total y registros | `invalidparameter`, `nopermissions` |
| `local_delegateaccount_create_delegation` | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `notificationmode` | resultado de la pareja | `error_unauthorised_realuser`, `error_ineligibleuser` |
| `local_delegateaccount_get_real_users_for_delegated_accounts` | `delegateduserids`, `page`, `perpage` | quién usa cada cuenta | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | crear, leer, actualizar |
