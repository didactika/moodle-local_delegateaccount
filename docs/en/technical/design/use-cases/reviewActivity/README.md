---
id: UC-005
name: reviewActivity
title: Review the activity of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Review the activity of a delegation — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewActivity/README.md) | [Analysis](../../../analysis/use-cases/reviewActivity/README.md) | **Design** | [Implementation](../../../implementation/use-cases/reviewActivity/README.md) | [Tests](../../../implementation/use-cases/reviewActivity/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/reviewActivity/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/activity.php` | page | `pages/activity.php:33` |
| `ActivityList` | component | `js/esm/src/ActivityList.tsx:122` |
| `get_activity_list::execute` | web service | `classes/external/get_activity_list.php:67` |
| `manager::get_delegation_activity_page` | method | `classes/manager.php:1256` |
| `manager::get_delegation_log_selector` | method | `classes/manager.php:1220` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_get_activity_list` | `delegationid`, `datefrom`, `dateto`, `search`, `page`, `perpage` | `total`, `haslog`, `rows` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `logstore_standard_log` | read |
| `local_delegateaccount` | read |
