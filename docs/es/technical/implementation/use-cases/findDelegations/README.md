---
id: UC-007
name: findDelegations
title: Buscar personas y delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Buscar personas y delegaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findDelegations/README.md) | [Análisis](../../../analysis/use-cases/findDelegations/README.md) | [Diseño](../../../design/use-cases/findDelegations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/findDelegations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/findDelegations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/manage.php` | página | `pages/manage.php:35` | sí |
| `pages/delegations.php` | página | `pages/delegations.php:33` | sí |
| `PeopleList` | componente | `js/esm/src/PeopleList.tsx:95` | sí |
| `get_user_list::execute` | servicio web | `classes/external/get_user_list.php:65` | sí |
| `get_delegation_list::execute` | servicio web | `classes/external/get_delegation_list.php:62` | sí |
| `listing::delegations` | método | `classes/local/listing.php:170` | sí |
| `listing::users` | método | `classes/local/listing.php:65` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| The authorised users are filtered by each status, by several and by search | flujo principal | `tests/behat/list_filters.feature:39` | pasa |
| role_setup_help_icon_until_a_role_grants_use | A1 | `tests/manager_test.php:565` | pasa |
| The delegations of one person are filtered by status and by search | A2, A3 | `tests/behat/list_filters.feature:162` | pasa |
| manage_grants_every_management_action | RN-023 | `tests/permission_test.php:57` | pasa |
