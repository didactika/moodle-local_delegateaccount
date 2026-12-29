---
id: UC-004
name: revokeDelegations
title: Revocar delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revocar delegaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDelegations/README.md) | [Análisis](../../../analysis/use-cases/revokeDelegations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/revokeDelegations/README.md) | [Pruebas](../../../implementation/use-cases/revokeDelegations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/revokeDelegations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `RevokeDialog` | componente | `js/esm/src/components/RevokeDialog.tsx:24` |
| `revoke_delegations::execute` | servicio web | `classes/external/revoke_delegations.php:56` |
| `manager::revoke_delegations` | método | `classes/manager.php:641` |
| `manager::end_sessions` | método | `classes/manager.php:438` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_revoke_delegations` | `delegationids`, `confirm` | `revokedcount` | `invalidparameter`, `error_maxbulkoperations` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | actualizar `timerevoked`, `userrevoked`, `activekey` |
| `local_delegateaccount_sess` | eliminar |
