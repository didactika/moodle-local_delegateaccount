---
id: UC-010
name: verifySession
title: Verificar una sesión delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verificar una sesión delegada — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/verifySession/README.md) | [Análisis](../../../analysis/use-cases/verifySession/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/verifySession/README.md) | [Pruebas](../../../implementation/use-cases/verifySession/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/verifySession/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `after_config::execute` | método | `classes/hook/after_config.php:39` |
| `manager::end_invalid_delegated_session` | método | `classes/manager.php:472` |
| `session_capabilities::apply` | método | `classes/session_capabilities.php:357` |
| `manager::record_use` | método | `classes/manager.php:394` |
| `observer::access_changed` | método | `classes/observer.php:32` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `after_config` | `\core\hook\after_config` | redirección a `/login/index.php` cuando termina | ninguno: un fallo es solo un mensaje de depuración |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | leer; actualizar `timelastused` |
| `local_delegateaccount_sess` | crear, eliminar |
