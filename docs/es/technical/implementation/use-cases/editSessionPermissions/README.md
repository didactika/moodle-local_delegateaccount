---
id: UC-003
name: editSessionPermissions
title: Editar los permisos de sesión
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Editar los permisos de sesión — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editSessionPermissions/README.md) | [Análisis](../../../analysis/use-cases/editSessionPermissions/README.md) | [Diseño](../../../design/use-cases/editSessionPermissions/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/editSessionPermissions/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/editSessionPermissions/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `PermissionEditor` | componente | `js/esm/src/PermissionEditor.tsx:253` | sí |
| `get_session_permissions::execute` | servicio web | `classes/external/get_session_permissions.php:62` | sí |
| `save_session_permissions::execute` | servicio web | `classes/external/save_session_permissions.php:60` | sí |
| `session_capabilities::update` | método | `classes/session_capabilities.php:182` | sí |
| `session_capabilities::get_weakened` | método | `classes/session_capabilities.php:320` | sí |
| `admin_setting_sessioncapabilities` | clase | `classes/admin_setting_sessioncapabilities.php:32` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An override of a delegation applies to the session it opens | flujo principal | `tests/behat/delegated_accounts.feature:86` | pasa |
| only_administrators_can_allow | A4, RN-018 | `tests/external/session_permissions_test.php:139` | pasa |
| Lifting a restriction of the site for one delegation asks for a second confirmation | A5, RN-016 | `tests/behat/delegated_accounts.feature:122` | pasa |
| delegation_overrides_win_over_site | RN-019 | `tests/session_capabilities_test.php:81` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
