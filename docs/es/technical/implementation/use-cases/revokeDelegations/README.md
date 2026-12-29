---
id: UC-004
name: revokeDelegations
title: Revocar delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revocar delegaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDelegations/README.md) | [Análisis](../../../analysis/use-cases/revokeDelegations/README.md) | [Diseño](../../../design/use-cases/revokeDelegations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/revokeDelegations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/revokeDelegations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `RevokeDialog` | componente | `js/esm/src/components/RevokeDialog.tsx:24` | sí |
| `revoke_delegations::execute` | servicio web | `classes/external/revoke_delegations.php:56` | sí |
| `manager::revoke_delegations` | método | `classes/manager.php:641` | sí |
| `manager::end_sessions` | método | `classes/manager.php:438` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An administrator revokes a delegation | flujo principal | `tests/behat/delegated_accounts.feature:56` | pasa |
| Revoking a delegation ends the session that is using it | flujo principal, RN-011 | `tests/behat/delegated_accounts.feature:71` | pasa |
| delegation_lifecycle_preserves_audit_evidence | A3, RN-010 | `tests/manager_test.php:91` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
