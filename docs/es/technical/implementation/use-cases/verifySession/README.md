---
id: UC-010
name: verifySession
title: Verificar una sesión delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verificar una sesión delegada — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/verifySession/README.md) | [Análisis](../../../analysis/use-cases/verifySession/README.md) | [Diseño](../../../design/use-cases/verifySession/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/verifySession/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/verifySession/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `after_config::execute` | método | `classes/hook/after_config.php:39` | sí |
| `manager::end_invalid_delegated_session` | método | `classes/manager.php:469` | sí |
| `session_capabilities::apply` | método | `classes/session_capabilities.php:357` | sí |
| `manager::record_use` | método | `classes/manager.php:391` | sí |
| `observer::access_changed` | método | `classes/observer.php:32` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| valid_delegated_session_is_kept | flujo principal | `tests/delegated_session_test.php:148` | pasa |
| core_login_as_session_is_ignored | A1 | `tests/delegated_session_test.php:284` | pasa |
| delegated_session_ends_after_expiry | A2, RN-006 | `tests/delegated_session_test.php:248` | pasa |
| session_is_remembered_by_its_next_request | A4 | `tests/delegated_session_test.php:189` | pasa |
| overrides_survive_a_role_change_in_the_request | RN-007 | `tests/session_capabilities_test.php:200` | pasa |
| Sin prueba automática | A3 |  | sin ejecutar |
