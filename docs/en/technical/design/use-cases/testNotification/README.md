---
id: UC-013
name: testNotification
title: Send a test notification
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Send a test notification — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/testNotification/README.md) | [Analysis](../../../analysis/use-cases/testNotification/README.md) | **Design** | [Implementation](../../../implementation/use-cases/testNotification/README.md) | [Tests](../../../implementation/use-cases/testNotification/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/testNotification/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/testnotification.php` | page | `pages/testnotification.php:32` |
| `test_notification_form` | class | `classes/form/test_notification_form.php:32` |
| `notification_manager::send_test` | method | `classes/notification_manager.php:129` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `pages/testnotification.php` | `language`, `action` | number of messages sent | `error_delegatedsession` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `config_plugins` | read |
