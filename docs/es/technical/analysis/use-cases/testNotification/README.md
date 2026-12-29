---
id: UC-013
name: testNotification
title: Enviar una notificación de prueba
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Enviar una notificación de prueba — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/testNotification/README.md) | **Análisis** | [Diseño](../../../design/use-cases/testNotification/README.md) | [Implementación](../../../implementation/use-cases/testNotification/README.md) | [Pruebas](../../../implementation/use-cases/testNotification/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/testNotification/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| TestNotificationView | frontera | La página que usa el actor. |
| NotificationController | control | Escribe y envía los mensajes de una delegación. |
| Notificación | entidad | El mensaje que dice al usuario autorizado o a la cuenta delegada que se ha concedido o revocado un acceso. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista no envía nada. |
| A2 | `sendTest` devuelve 0. |

## Colaboración

![Colaboración](./collaboration.svg)
