---
id: UC-015
name: configureNotifications
title: Configure the notifications
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configure the notifications — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/configureNotifications/README.md) | [Analysis](../../../analysis/use-cases/configureNotifications/README.md) | **Design** | [Implementation](../../../implementation/use-cases/configureNotifications/README.md) | [Tests](../../../implementation/use-cases/configureNotifications/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/configureNotifications/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `settings.php` | page | `settings.php:43` |
| `admin_setting_notificationtemplate` | class | `classes/admin_setting_notificationtemplate.php:26` |
| `admin_setting_notificationsubject` | class | `classes/admin_setting_notificationsubject.php:26` |
| `admin_setting_messagechooser` | class | `classes/admin_setting_messagechooser.php:32` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `settings.php` | policy, recipients, subject and text of each message | saved settings | `error_invalidtemplateplaceholder` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `config_plugins` | update |
