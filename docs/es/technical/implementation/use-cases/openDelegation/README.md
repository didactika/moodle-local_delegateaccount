---
id: UC-008
name: openDelegation
title: Abrir una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Abrir una delegación — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegation/README.md) | [Análisis](../../../analysis/use-cases/openDelegation/README.md) | [Diseño](../../../design/use-cases/openDelegation/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openDelegation/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openDelegation/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/delegation.php` | página | `pages/delegation.php:34` | sí |
| `manager::get_delegation_status` | método | `classes/manager.php:815` | sí |
| `manager::get_delegation_display_end` | método | `classes/manager.php:863` | sí |
| `session_capabilities::get_overrides` | método | `classes/session_capabilities.php:72` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| The pages of a person, of a delegation and of its activity | flujo principal | `tests/behat/accessibility.feature:38` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
