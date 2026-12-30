---
id: UC-008
name: openDelegation
title: Abrir una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Abrir una delegación — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegation/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openDelegation/README.md) | [Implementación](../../../implementation/use-cases/openDelegation/README.md) | [Pruebas](../../../implementation/use-cases/openDelegation/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openDelegation/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenDelegationView | frontera | La página que usa el actor. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Usuario autorizado | entidad | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isRevoked` oculta las acciones. |
| A2 | `readHistory` no encuentra nombre. |
| A3 | `countPermissions` da el número. |

## Colaboración

![Colaboración](./collaboration.svg)
