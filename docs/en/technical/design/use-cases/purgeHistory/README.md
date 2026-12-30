---
id: UC-020
name: purgeHistory
title: Delete old ended delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Delete old ended delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/purgeHistory/README.md) | [Analysis](../../../analysis/use-cases/purgeHistory/README.md) | **Design** | [Implementation](../../../implementation/use-cases/purgeHistory/README.md) | [Tests](../../../implementation/use-cases/purgeHistory/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/purgeHistory/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `db/tasks.php` | declaration | `db/tasks.php:29` |
| `purge_history::execute` | method | `classes/task/purge_history.php:41` |
| `manager::purge_history` | method | `classes/manager.php:726` |
| `settings.php` | page | `settings.php:97` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `purge_history` | none | number of deleted delegations | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | delete |
| `local_delegateaccount_caps` | delete |
| `local_delegateaccount_sess` | delete |
