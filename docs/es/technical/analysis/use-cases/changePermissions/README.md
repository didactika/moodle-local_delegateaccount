---
id: UC-011
name: changePermissions
title: Cambiar los permisos de varias delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Cambiar los permisos de varias delegaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changePermissions/README.md) | **Análisis** | [Diseño](../../../design/use-cases/changePermissions/README.md) | [Implementación](../../../implementation/use-cases/changePermissions/README.md) | [Pruebas](../../../implementation/use-cases/changePermissions/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/changePermissions/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ChangePermissionsView | frontera | La página que usa el actor. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `copyPermissions` combina. |
| A2 | `copyPermissions` quita el resto. |
| A3 | `checkChanges` lo rechaza. |
| A4 | `findLifted` devuelve las capacidades. |

## Colaboración

![Colaboración](./collaboration.svg)
