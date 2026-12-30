---
id: UC-011
name: changePermissions
title: Change the permissions of several delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Change the permissions of several delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changePermissions/README.md) | [Analysis](../../../analysis/use-cases/changePermissions/README.md) | **Design** | [Implementation](../../../implementation/use-cases/changePermissions/README.md) | [Tests](../../../implementation/use-cases/changePermissions/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/changePermissions/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `BulkPermissions` | component | `js/esm/src/components/BulkPermissions.tsx:43` |
| `update_session_permissions::execute` | web service | `classes/external/update_session_permissions.php:72` |
| `list_service::resolve_selection` | method | `classes/external/list_service.php:160` |
| `session_capabilities::update_many` | method | `classes/session_capabilities.php:221` |
| `session_capabilities::copy` | method | `classes/session_capabilities.php:242` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_update_session_permissions` | `selection`, `changes`, `copyfrom`, `replace`, `confirmweaken` | `count` | `error_cannotallow`, `error_weakensite`, `invalidparameter` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount_caps` | create, delete |
