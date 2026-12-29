---
id: UC-010
name: verifySession
title: Verificar una sesión delegada
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verificar una sesión delegada — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/verifySession/README.md) | **Análisis** | [Diseño](../../../design/use-cases/verifySession/README.md) | [Implementación](../../../implementation/use-cases/verifySession/README.md) | [Pruebas](../../../implementation/use-cases/verifySession/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/verifySession/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleRequest | frontera | Donde Moodle o el cron lo inicia. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| SessionPermissionController | control | Guarda los permisos de sesión y los aplica a una sesión. |
| Sesión delegada | entidad | Una sesión abierta con una delegación. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Permiso de sesión | entidad | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isDelegated` es falso. |
| A2 | `checkAccess` devuelve un motivo y se ejecuta `endSession`. |
| A3 | `endSession` no redirige. |
| A4 | `rememberSession` lo reemplaza. |

## Colaboración

![Colaboración](./collaboration.svg)
