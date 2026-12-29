---
id: UC-009
name: findAccounts
title: Find my delegated accounts
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Find my delegated accounts — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findAccounts/README.md) | [Analysis](../../../analysis/use-cases/findAccounts/README.md) | **Design** | [Implementation](../../../implementation/use-cases/findAccounts/README.md) | [Tests](../../../implementation/use-cases/findAccounts/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/findAccounts/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `pages/accounts.php` | page | `pages/accounts.php:32` |
| `MyAccounts` | component | `js/esm/src/MyAccounts.tsx:82` |
| `get_my_accounts::execute` | web service | `classes/external/get_my_accounts.php:56` |
| `listing::my_accounts` | method | `classes/local/listing.php:263` |
| `extend_user_menu::execute` | method | `classes/hook/extend_user_menu.php:35` |
| `local_delegateaccount_import_tours` | function | `lib.php:35` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_get_my_accounts` | `search`, `page`, `perpage` | `total`, `rows` | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | read |
| `user` | read |
