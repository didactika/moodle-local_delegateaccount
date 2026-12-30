---
id: UC-006
name: editDelegations
title: Editar el periodo de delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Editar el periodo de delegaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDelegations/README.md) | [Análisis](../../../analysis/use-cases/editDelegations/README.md) | [Diseño](../../../design/use-cases/editDelegations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/editDelegations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/editDelegations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `DelegationActions` | componente | `js/esm/src/DelegationActions.tsx:63` | sí |
| `bulk_edit_dynamic_form::validation` | método | `classes/form/bulk_edit_dynamic_form.php:56` | sí |
| `bulk_edit_dynamic_form::process_dynamic_submission` | método | `classes/form/bulk_edit_dynamic_form.php:90` | sí |
| `manager::update_delegations` | método | `classes/manager.php:800` | sí |
| `manager::validate_update` | método | `classes/manager.php:1467` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| bulk_update_is_scoped_to_one_authorised_user | flujo principal | `tests/manager_test.php:219` | pasa |
| end_date_is_later_than_the_start_date | A1, RN-022 | `tests/manager_test.php:480` | pasa |
| bulk_update_rejects_mixed_owner_selection_atomically | A2 | `tests/manager_test.php:270` | pasa |
| update_reactivation_respects_delegation_limit | A3 | `tests/delegated_session_test.php:298` | pasa |
