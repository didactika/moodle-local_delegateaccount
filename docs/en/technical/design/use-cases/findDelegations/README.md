---
id: UC-007
name: findDelegations
title: Find people and delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Find people and delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findDelegations/README.md) | [Analysis](../../../analysis/use-cases/findDelegations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/findDelegations/README.md) | [Tests](../../../implementation/use-cases/findDelegations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/findDelegations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/manage.php` | page | `pages/manage.php:35` |
| `pages/delegations.php` | page | `pages/delegations.php:33` |
| `PeopleList` | component | `js/esm/src/PeopleList.tsx:95` |
| `get_user_list::execute` | web service | `classes/external/get_user_list.php:65` |
| `get_delegation_list::execute` | web service | `classes/external/get_delegation_list.php:62` |
| `listing::delegations` | method | `classes/local/listing.php:170` |
| `listing::users` | method | `classes/local/listing.php:65` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_get_user_list` | `scope`, `search`, `status`, `sort`, `direction`, `page`, `perpage` | `total`, `counts`, `rows` | `nopermissions` |
| `local_delegateaccount_get_delegation_list` | `filters`, `sort`, `direction`, `page`, `perpage` | `total`, `counts`, `rows` | `invalidparameter` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | read |
| `user` | read |
