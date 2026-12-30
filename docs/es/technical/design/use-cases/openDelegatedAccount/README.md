---
id: UC-002
name: openDelegatedAccount
title: Abrir una cuenta delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Abrir una cuenta delegada — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegatedAccount/README.md) | [Análisis](../../../analysis/use-cases/openDelegatedAccount/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Pruebas](../../../implementation/use-cases/openDelegatedAccount/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openDelegatedAccount/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/loginas.php` | página | `pages/loginas.php:29` |
| `before_top_of_body::execute` | método | `classes/hook/before_top_of_body.php:35` |
| `extend_user_menu::execute` | método | `classes/hook/extend_user_menu.php:35` |
| `manager::get_delegated_access_error` | método | `classes/manager.php:325` |
| `manager::start_delegated_session` | método | `classes/manager.php:367` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `pages/loginas.php` | `id`, `sesskey` | redirección a `/my/` | `error_unauthorised`, `error_targetunavailable`, `error_privilegedtarget`, `error_alreadyloggedinas` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount_sess` | crear |
| `local_delegateaccount` | actualizar `timelastused` |
