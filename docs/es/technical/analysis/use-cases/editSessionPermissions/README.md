---
id: UC-003
name: editSessionPermissions
title: Editar los permisos de sesión
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Editar los permisos de sesión — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editSessionPermissions/README.md) | **Análisis** | [Diseño](../../../design/use-cases/editSessionPermissions/README.md) | [Implementación](../../../implementation/use-cases/editSessionPermissions/README.md) | [Pruebas](../../../implementation/use-cases/editSessionPermissions/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/editSessionPermissions/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| EditSessionPermissionsView | frontera | La página que usa el actor. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `mayEdit` es falso. |
| A2 | La vista no envía nada. |
| A3 | `readPermissions` devuelve los del origen. |
| A4 | `checkChanges` lo rechaza. |
| A5 | `findLifted` devuelve las capacidades. |

## Colaboración

![Colaboración](./collaboration.svg)
