---
id: UC-002
name: openDelegatedAccount
title: Abrir una cuenta delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Abrir una cuenta delegada — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegatedAccount/README.md) | [Análisis](../../../analysis/use-cases/openDelegatedAccount/README.md) | [Diseño](../../../design/use-cases/openDelegatedAccount/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openDelegatedAccount/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openDelegatedAccount/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/loginas.php` | página | `pages/loginas.php:29` | sí |
| `before_top_of_body::execute` | método | `classes/hook/before_top_of_body.php:35` | sí |
| `extend_user_menu::execute` | método | `classes/hook/extend_user_menu.php:35` | sí |
| `manager::get_delegated_access_error` | método | `classes/manager.php:328` | sí |
| `manager::start_delegated_session` | método | `classes/manager.php:370` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An authorised user opens a delegated account from the user menu | flujo principal | `tests/behat/delegated_accounts.feature:36` | pasa |
| access_is_allowed_for_valid_delegation | flujo principal, RN-003 | `tests/delegated_session_test.php:66` | pasa |
| access_is_refused_for_unavailable_targets | A2 | `tests/delegated_session_test.php:88` | pasa |
| access_is_refused_when_target_becomes_site_admin | A3 | `tests/delegated_session_test.php:73` | pasa |
| real_user_enters_the_courses_of_the_account | RN-026 | `tests/session_capabilities_test.php:357` | pasa |
| record_use | RN-027 | `tests/delegated_session_test.php:366` | pasa |
| Sin prueba automática | A1, A4 |  | sin ejecutar |
