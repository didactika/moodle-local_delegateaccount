---
id: UC-003
name: editSessionPermissions
title: Edit session permissions
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Edit session permissions — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editSessionPermissions/README.md) | [Analysis](../../../analysis/use-cases/editSessionPermissions/README.md) | **Design** | [Implementation](../../../implementation/use-cases/editSessionPermissions/README.md) | [Tests](../../../implementation/use-cases/editSessionPermissions/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/editSessionPermissions/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `PermissionEditor` | component | `js/esm/src/PermissionEditor.tsx:253` |
| `get_session_permissions::execute` | web service | `classes/external/get_session_permissions.php:62` |
| `save_session_permissions::execute` | web service | `classes/external/save_session_permissions.php:60` |
| `session_capabilities::update` | method | `classes/session_capabilities.php:182` |
| `session_capabilities::get_weakened` | method | `classes/session_capabilities.php:320` |
| `admin_setting_sessioncapabilities` | class | `classes/admin_setting_sessioncapabilities.php:32` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_get_session_permissions` | `delegationid` | `capabilities`, `overrides`, `site`, `canedit` | `nopermissions` |
| `local_delegateaccount_save_session_permissions` | `delegationid`, `changes`, `confirmweaken` | `changed`, `overrides` | `error_cannotallow`, `error_weakensite`, `error_unknowncapability` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount_caps` | create, update, delete |
