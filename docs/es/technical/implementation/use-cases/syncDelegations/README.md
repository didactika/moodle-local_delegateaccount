---
id: UC-016
name: syncDelegations
title: Sincronizar delegaciones con otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sincronizar delegaciones con otro sistema — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/syncDelegations/README.md) | [Análisis](../../../analysis/use-cases/syncDelegations/README.md) | [Diseño](../../../design/use-cases/syncDelegations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/syncDelegations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/syncDelegations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `services` | declaración | `db/services.php:167` | sí |
| `delegation_service::require_permission` | método | `classes/external/delegation_service.php:46` | sí |
| `get_delegations::execute` | servicio web | `classes/external/get_delegations.php:57` | sí |
| `create_delegations::execute` | servicio web | `classes/external/create_delegations.php:69` | sí |
| `update_delegations::execute` | servicio web | `classes/external/update_delegations.php:67` | sí |
| `get_delegation_activity::execute` | servicio web | `classes/external/get_delegation_activity.php:64` | sí |
| `get_real_users_for_delegated_accounts::execute` | servicio web | `classes/external/get_real_users_for_delegated_accounts.php:58` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| create_and_list_delegations_are_idempotent | flujo principal, A3 | `tests/delegation_api_test.php:162` | pasa |
| service_functions_enforce_independent_capabilities | A1 | `tests/delegation_api_test.php:209` | pasa |
| service_rejects_oversized_pages | A2 | `tests/delegation_api_test.php:312` | pasa |
| service_revocation_requires_confirmation | A4 | `tests/delegation_api_test.php:227` | pasa |
