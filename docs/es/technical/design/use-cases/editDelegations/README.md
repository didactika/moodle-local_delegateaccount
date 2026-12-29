---
id: UC-006
name: editDelegations
title: Editar el periodo de delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Editar el periodo de delegaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDelegations/README.md) | [Análisis](../../../analysis/use-cases/editDelegations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/editDelegations/README.md) | [Pruebas](../../../implementation/use-cases/editDelegations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/editDelegations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `DelegationActions` | componente | `js/esm/src/DelegationActions.tsx:63` |
| `bulk_edit_dynamic_form::validation` | método | `classes/form/bulk_edit_dynamic_form.php:56` |
| `bulk_edit_dynamic_form::process_dynamic_submission` | método | `classes/form/bulk_edit_dynamic_form.php:90` |
| `manager::update_delegations` | método | `classes/manager.php:800` |
| `manager::validate_update` | método | `classes/manager.php:1467` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_update_delegations` | `delegationids`, `realuserid`, `timestart`, `timeend`, `notificationmode` | `updatedcount` | `error_invaliddelegations`, `error_invalidperiod`, `error_maxdelegations` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | actualizar `timestart`, `timeend`, `notificationmode` |
