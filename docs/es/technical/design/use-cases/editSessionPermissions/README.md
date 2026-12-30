---
id: UC-003
name: editSessionPermissions
title: Editar los permisos de sesión
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Editar los permisos de sesión — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editSessionPermissions/README.md) | [Análisis](../../../analysis/use-cases/editSessionPermissions/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/editSessionPermissions/README.md) | [Pruebas](../../../implementation/use-cases/editSessionPermissions/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/editSessionPermissions/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `PermissionEditor` | componente | `js/esm/src/PermissionEditor.tsx:253` |
| `get_session_permissions::execute` | servicio web | `classes/external/get_session_permissions.php:62` |
| `save_session_permissions::execute` | servicio web | `classes/external/save_session_permissions.php:60` |
| `session_capabilities::update` | método | `classes/session_capabilities.php:182` |
| `session_capabilities::get_weakened` | método | `classes/session_capabilities.php:320` |
| `admin_setting_sessioncapabilities` | clase | `classes/admin_setting_sessioncapabilities.php:32` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_get_session_permissions` | `delegationid` | `capabilities`, `overrides`, `site`, `canedit` | `nopermissions` |
| `local_delegateaccount_save_session_permissions` | `delegationid`, `changes`, `confirmweaken` | `changed`, `overrides` | `error_cannotallow`, `error_weakensite`, `error_unknowncapability` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount_caps` | crear, actualizar, eliminar |
