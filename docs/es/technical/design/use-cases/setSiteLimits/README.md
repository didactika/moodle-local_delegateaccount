---
id: UC-014
name: setSiteLimits
title: Establecer los límites del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Establecer los límites del sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setSiteLimits/README.md) | [Análisis](../../../analysis/use-cases/setSiteLimits/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/setSiteLimits/README.md) | [Pruebas](../../../implementation/use-cases/setSiteLimits/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/setSiteLimits/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `settings.php` | página | `settings.php:39` |
| `manager::get_delegation_limit_error` | método | `classes/manager.php:1494` |
| `manager::get_bulk_operation_error` | método | `classes/manager.php:1543` |
| `manager::protect_privileged_targets` | método | `classes/manager.php:507` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `settings.php` | valores de los ajustes | ajustes guardados | no es un número |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `config_plugins` | actualizar |
