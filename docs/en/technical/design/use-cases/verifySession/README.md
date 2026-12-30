---
id: UC-010
name: verifySession
title: Verify a delegated session
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verify a delegated session — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/verifySession/README.md) | [Analysis](../../../analysis/use-cases/verifySession/README.md) | **Design** | [Implementation](../../../implementation/use-cases/verifySession/README.md) | [Tests](../../../implementation/use-cases/verifySession/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/verifySession/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `after_config::execute` | method | `classes/hook/after_config.php:39` |
| `manager::end_invalid_delegated_session` | method | `classes/manager.php:472` |
| `session_capabilities::apply` | method | `classes/session_capabilities.php:357` |
| `manager::record_use` | method | `classes/manager.php:394` |
| `observer::access_changed` | method | `classes/observer.php:32` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `after_config` | `\core\hook\after_config` | redirect to `/login/index.php` when it ends | none: a failure is only a debugging message |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | read; update `timelastused` |
| `local_delegateaccount_sess` | create, delete |
