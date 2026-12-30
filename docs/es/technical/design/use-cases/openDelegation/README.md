---
id: UC-008
name: openDelegation
title: Abrir una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Abrir una delegación — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegation/README.md) | [Análisis](../../../analysis/use-cases/openDelegation/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openDelegation/README.md) | [Pruebas](../../../implementation/use-cases/openDelegation/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openDelegation/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/delegation.php` | página | `pages/delegation.php:36` |
| `manager::get_delegation_status` | método | `classes/manager.php:853` |
| `manager::get_delegation_display_end` | método | `classes/manager.php:901` |
| `session_capabilities::get_overrides` | método | `classes/session_capabilities.php:72` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `pages/delegation.php` | `realuserid`, `delegationid`, `tab` | la página | `invalidrecord`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | leer |
| `local_delegateaccount_caps` | leer |
