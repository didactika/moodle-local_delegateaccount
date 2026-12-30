---
id: UC-012
name: notifyPeople
title: Notify the people of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notify the people of a delegation — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/notifyPeople/README.md) | [Analysis](../../../analysis/use-cases/notifyPeople/README.md) | **Design** | [Implementation](../../../implementation/use-cases/notifyPeople/README.md) | [Tests](../../../implementation/use-cases/notifyPeople/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/notifyPeople/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `notification_manager::notify` | method | `classes/notification_manager.php:63` |
| `notification_manager::should_notify` | method | `classes/notification_manager.php:253` |
| `notification_manager::render_message` | method | `classes/notification_manager.php:419` |
| `messageproviders` | declaration | `db/messages.php:27` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `notify` | `delegation`, `action`, `actorid` | whether any message was sent | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | update `timenotified` |
| `config_plugins` | read |
