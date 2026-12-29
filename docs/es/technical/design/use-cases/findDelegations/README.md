---
id: UC-007
name: findDelegations
title: Buscar personas y delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Buscar personas y delegaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findDelegations/README.md) | [Análisis](../../../analysis/use-cases/findDelegations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/findDelegations/README.md) | [Pruebas](../../../implementation/use-cases/findDelegations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/findDelegations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/manage.php` | página | `pages/manage.php:35` |
| `pages/delegations.php` | página | `pages/delegations.php:33` |
| `PeopleList` | componente | `js/esm/src/PeopleList.tsx:95` |
| `get_user_list::execute` | servicio web | `classes/external/get_user_list.php:65` |
| `get_delegation_list::execute` | servicio web | `classes/external/get_delegation_list.php:62` |
| `listing::delegations` | método | `classes/local/listing.php:170` |
| `listing::users` | método | `classes/local/listing.php:65` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_get_user_list` | `scope`, `search`, `status`, `sort`, `direction`, `page`, `perpage` | `total`, `counts`, `rows` | `nopermissions` |
| `local_delegateaccount_get_delegation_list` | `filters`, `sort`, `direction`, `page`, `perpage` | `total`, `counts`, `rows` | `invalidparameter` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | leer |
| `user` | leer |
