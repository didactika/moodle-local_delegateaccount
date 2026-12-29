---
id: UC-008
name: openDelegation
title: Open a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Open a delegation — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegation/README.md) | [Analysis](../../../analysis/use-cases/openDelegation/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openDelegation/README.md) | [Tests](../../../implementation/use-cases/openDelegation/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openDelegation/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/delegation.php` | page | `pages/delegation.php:34` |
| `manager::get_delegation_status` | method | `classes/manager.php:853` |
| `manager::get_delegation_display_end` | method | `classes/manager.php:901` |
| `session_capabilities::get_overrides` | method | `classes/session_capabilities.php:72` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `pages/delegation.php` | `realuserid`, `delegationid`, `tab` | the page | `invalidrecord`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | read |
| `local_delegateaccount_caps` | read |
