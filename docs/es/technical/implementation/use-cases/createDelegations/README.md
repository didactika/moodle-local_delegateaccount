---
id: UC-001
name: createDelegations
title: Crear delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Crear delegaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDelegations/README.md) | [Análisis](../../../analysis/use-cases/createDelegations/README.md) | [Diseño](../../../design/use-cases/createDelegations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/createDelegations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/createDelegations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `CreateButton` | componente | `js/esm/src/CreateButton.tsx:38` | sí |
| `assign_dynamic_form::validation` | método | `classes/form/assign_dynamic_form.php:100` | sí |
| `assign_dynamic_form::process_dynamic_submission` | método | `classes/form/assign_dynamic_form.php:164` | sí |
| `manager::create_delegations` | método | `classes/manager.php:516` | sí |
| `get_authorised_user_options::execute` | servicio web | `classes/external/get_authorised_user_options.php:54` | sí |
| `get_delegated_account_options::execute` | servicio web | `classes/external/get_delegated_account_options.php:54` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An administrator creates a delegation from the management page | flujo principal | `tests/behat/delegated_accounts.feature:23` | pasa |
| maximum_duration_applies_only_when_end_date_is_required | A1 | `tests/manager_test.php:494` | pasa |
| delegation_limit_is_enforced_per_authorised_user | A2 | `tests/manager_test.php:396` | pasa |
| ineligible_and_privileged_targets_are_rejected | A3 | `tests/manager_test.php:415` | pasa |
| create_delegations_is_idempotent_and_excludes_self_delegation | A4, RN-025 | `tests/manager_test.php:32` | pasa |
| expired_delegation_is_renewed | A5, RN-014 | `tests/manager_test.php:593` | pasa |
