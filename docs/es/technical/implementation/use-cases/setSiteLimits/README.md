---
id: UC-014
name: setSiteLimits
title: Establecer los límites del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Establecer los límites del sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setSiteLimits/README.md) | [Análisis](../../../analysis/use-cases/setSiteLimits/README.md) | [Diseño](../../../design/use-cases/setSiteLimits/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/setSiteLimits/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/setSiteLimits/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `settings.php` | página | `settings.php:39` | sí |
| `manager::get_delegation_limit_error` | método | `classes/manager.php:1494` | sí |
| `manager::get_bulk_operation_error` | método | `classes/manager.php:1543` | sí |
| `manager::protect_privileged_targets` | método | `classes/manager.php:507` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| delegation_limit_is_enforced_per_authorised_user | flujo principal | `tests/manager_test.php:396` | pasa |
| open_ended_delegation_can_be_disabled | A1 | `tests/manager_test.php:380` | pasa |
| ineligible_and_privileged_targets_are_rejected | A3, RN-004 | `tests/manager_test.php:415` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
