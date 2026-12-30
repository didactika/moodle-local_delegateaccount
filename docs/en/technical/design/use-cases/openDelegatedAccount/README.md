---
id: UC-002
name: openDelegatedAccount
title: Open a delegated account
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Open a delegated account — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegatedAccount/README.md) | [Analysis](../../../analysis/use-cases/openDelegatedAccount/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Tests](../../../implementation/use-cases/openDelegatedAccount/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openDelegatedAccount/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/loginas.php` | page | `pages/loginas.php:29` |
| `before_top_of_body::execute` | method | `classes/hook/before_top_of_body.php:36` |
| `extend_user_menu::execute` | method | `classes/hook/extend_user_menu.php:35` |
| `manager::get_delegated_access_error` | method | `classes/manager.php:328` |
| `manager::start_delegated_session` | method | `classes/manager.php:370` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `pages/loginas.php` | `id`, `sesskey` | redirect to `/my/` | `error_unauthorised`, `error_targetunavailable`, `error_privilegedtarget`, `error_alreadyloggedinas` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount_sess` | create |
| `local_delegateaccount` | update `timelastused` |
