---
id: UC-001
name: createDelegations
title: Crear delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Crear delegaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDelegations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/createDelegations/README.md) | [Implementación](../../../implementation/use-cases/createDelegations/README.md) | [Pruebas](../../../implementation/use-cases/createDelegations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/createDelegations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| CreateDelegationsView | frontera | La página que usa el actor. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| NotificationController | control | Escribe y envía los mensajes de una delegación. |
| Límites del sitio | entidad | Los ajustes que acotan las delegaciones del sitio. |
| Cuenta delegada | entidad | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkPeriod` devuelve el motivo. |
| A2 | `checkLimits` devuelve el límite. |
| A3 | `canTakePart` es falso. |
| A4 | `findCurrent` devuelve todas las parejas. |
| A5 | `renewDelegation` copia los permisos. |

## Colaboración

![Colaboración](./collaboration.svg)
