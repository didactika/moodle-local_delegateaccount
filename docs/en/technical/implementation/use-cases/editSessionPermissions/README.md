---
id: UC-003
name: editSessionPermissions
title: Edit session permissions
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Edit session permissions — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editSessionPermissions/README.md) | [Analysis](../../../analysis/use-cases/editSessionPermissions/README.md) | [Design](../../../design/use-cases/editSessionPermissions/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/editSessionPermissions/README.md#tests) |

Design: [README](../../../design/use-cases/editSessionPermissions/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `PermissionEditor` | component | `js/esm/src/PermissionEditor.tsx:253` | yes |
| `get_session_permissions::execute` | web service | `classes/external/get_session_permissions.php:62` | yes |
| `save_session_permissions::execute` | web service | `classes/external/save_session_permissions.php:60` | yes |
| `session_capabilities::update` | method | `classes/session_capabilities.php:182` | yes |
| `session_capabilities::get_weakened` | method | `classes/session_capabilities.php:320` | yes |
| `admin_setting_sessioncapabilities` | class | `classes/admin_setting_sessioncapabilities.php:32` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An override of a delegation applies to the session it opens | main flow | `tests/behat/delegated_accounts.feature:86` | passing |
| only_administrators_can_allow | A4, RN-018 | `tests/external/session_permissions_test.php:139` | passing |
| Lifting a restriction of the site for one delegation asks for a second confirmation | A5, RN-016 | `tests/behat/delegated_accounts.feature:122` | passing |
| delegation_overrides_win_over_site | RN-019 | `tests/session_capabilities_test.php:81` | passing |
| No automated test | A1, A2, A3 |  | not run |
