---
id: UC-015
name: configureNotifications
title: Configurar las notificaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configurar las notificaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/configureNotifications/README.md) | **Análisis** | [Diseño](../../../design/use-cases/configureNotifications/README.md) | [Implementación](../../../implementation/use-cases/configureNotifications/README.md) | [Pruebas](../../../implementation/use-cases/configureNotifications/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/configureNotifications/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ConfigureNotificationsView | frontera | La página que usa el actor. |
| NotificationController | control | Escribe y envía los mensajes de una delegación. |
| Notificación | entidad | El mensaje que dice al usuario autorizado o a la cuenta delegada que se ha concedido o revocado un acceso. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isNever` es verdadero. |
| A2 | `checkPlaceholders` lo devuelve. |
| A3 | `readText` devuelve el incluido. |

## Colaboración

![Colaboración](./collaboration.svg)
