---
id: UC-009
name: findAccounts
title: Buscar mis cuentas delegadas
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Buscar mis cuentas delegadas — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findAccounts/README.md) | [Análisis](../../../analysis/use-cases/findAccounts/README.md) | [Diseño](../../../design/use-cases/findAccounts/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/findAccounts/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/findAccounts/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/accounts.php` | página | `pages/accounts.php:32` | sí |
| `MyAccounts` | componente | `js/esm/src/MyAccounts.tsx:82` | sí |
| `get_my_accounts::execute` | servicio web | `classes/external/get_my_accounts.php:56` | sí |
| `listing::my_accounts` | método | `classes/local/listing.php:263` | sí |
| `extend_user_menu::execute` | método | `classes/hook/extend_user_menu.php:35` | sí |
| `local_delegateaccount_import_tours` | función | `lib.php:35` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An authorised user searches their accounts | flujo principal | `tests/behat/list_filters.feature:199` | pasa |
| user_without_active_delegation_has_no_fallback_link | A1 | `tests/extend_user_menu_test.php:69` | pasa |
| active_delegations_add_one_native_fallback_link | A2 | `tests/extend_user_menu_test.php:32` | pasa |
| Sin prueba automática | A3 |  | sin ejecutar |
