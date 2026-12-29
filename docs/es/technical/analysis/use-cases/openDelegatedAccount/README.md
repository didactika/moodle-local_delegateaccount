---
id: UC-002
name: openDelegatedAccount
title: Abrir una cuenta delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Abrir una cuenta delegada — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDelegatedAccount/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openDelegatedAccount/README.md) | [Implementación](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Pruebas](../../../implementation/use-cases/openDelegatedAccount/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openDelegatedAccount/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenDelegatedAccountView | frontera | La página que usa el actor. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Cuenta delegada | entidad | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. |
| Usuario autorizado | entidad | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkAccess` devuelve `unauthorised`. |
| A2 | `checkAccess` devuelve `targetunavailable`. |
| A3 | `checkAccess` devuelve `privilegedtarget`. |
| A4 | No se llega a `startSession`. |

## Colaboración

![Colaboración](./collaboration.svg)
