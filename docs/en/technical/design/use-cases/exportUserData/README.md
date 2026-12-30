---
id: UC-017
name: exportUserData
title: Export the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export the data of a person — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportUserData/README.md) | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | **Design** | [Implementation](../../../implementation/use-cases/exportUserData/README.md) | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/exportUserData/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `provider::export_user_data` | method | `classes/privacy/provider.php:169` |
| `provider::get_metadata` | method | `classes/privacy/provider.php:44` |
| `provider::get_session_times` | method | `classes/privacy/provider.php:281` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `export_user_data` | `approved_contextlist` | data for the export | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | read |
| `local_delegateaccount_caps` | read |
| `local_delegateaccount_sess` | read |
