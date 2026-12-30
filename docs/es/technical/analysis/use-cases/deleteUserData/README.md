---
id: UC-018
name: deleteUserData
title: Eliminar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Eliminar los datos de una persona — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | **Análisis** | [Diseño](../../../design/use-cases/deleteUserData/README.md) | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/deleteUserData/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| PrivacyDeletion | frontera | Donde Moodle o el cron lo inicia. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `deleteData` termina enseguida. |
| A2 | `findOwn` no devuelve ninguna. |

## Colaboración

![Colaboración](./collaboration.svg)
