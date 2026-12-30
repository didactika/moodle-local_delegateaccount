---
id: UC-009
name: findAccounts
title: Buscar mis cuentas delegadas
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Buscar mis cuentas delegadas — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findAccounts/README.md) | [Análisis](../../../analysis/use-cases/findAccounts/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/findAccounts/README.md) | [Pruebas](../../../implementation/use-cases/findAccounts/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/findAccounts/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/accounts.php` | página | `pages/accounts.php:32` |
| `MyAccounts` | componente | `js/esm/src/MyAccounts.tsx:82` |
| `get_my_accounts::execute` | servicio web | `classes/external/get_my_accounts.php:56` |
| `listing::my_accounts` | método | `classes/local/listing.php:263` |
| `extend_user_menu::execute` | método | `classes/hook/extend_user_menu.php:35` |
| `local_delegateaccount_import_tours` | función | `lib.php:35` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_get_my_accounts` | `search`, `page`, `perpage` | `total`, `rows` | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | leer |
| `user` | leer |
