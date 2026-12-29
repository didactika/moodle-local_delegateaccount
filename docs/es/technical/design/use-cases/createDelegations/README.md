---
id: UC-001
name: createDelegations
title: Crear delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Crear delegaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDelegations/README.md) | [Análisis](../../../analysis/use-cases/createDelegations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/createDelegations/README.md) | [Pruebas](../../../implementation/use-cases/createDelegations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/createDelegations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `CreateButton` | componente | `js/esm/src/CreateButton.tsx:38` |
| `assign_dynamic_form::validation` | método | `classes/form/assign_dynamic_form.php:100` |
| `assign_dynamic_form::process_dynamic_submission` | método | `classes/form/assign_dynamic_form.php:164` |
| `manager::create_delegations` | método | `classes/manager.php:516` |
| `get_authorised_user_options::execute` | servicio web | `classes/external/get_authorised_user_options.php:54` |
| `get_delegated_account_options::execute` | servicio web | `classes/external/get_delegated_account_options.php:54` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_create_delegations` | `realuserids`, `delegateduserids`, `timestart`, `timeend`, `notificationmode` | un resultado por pareja | `error_invalidperiod`, `error_maxbulkoperations`, `error_maxdelegations`, `error_ineligibleuser`, `error_privilegedtarget` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | crear; cerrar la caducada |
| `local_delegateaccount_caps` | crear la copia |
