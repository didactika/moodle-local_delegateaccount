---
id: UC-012
name: notifyPeople
title: Notificar a las personas de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notificar a las personas de una delegación — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/notifyPeople/README.md) | **Análisis** | [Diseño](../../../design/use-cases/notifyPeople/README.md) | [Implementación](../../../implementation/use-cases/notifyPeople/README.md) | [Pruebas](../../../implementation/use-cases/notifyPeople/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/notifyPeople/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DelegationSaved | frontera | Donde Moodle o el cron lo inicia. |
| NotificationController | control | Escribe y envía los mensajes de una delegación. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Usuario autorizado | entidad | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. |
| Cuenta delegada | entidad | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. |
| Notificación | entidad | El mensaje que dice al usuario autorizado o a la cuenta delegada que se ha concedido o revocado un acceso. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `shouldNotify` es falso. |
| A2 | `shouldNotify` es falso. |
| A3 | `chooseLanguage` devuelve el del sitio. |
| A4 | `sendMessage` falla solo. |

## Colaboración

![Colaboración](./collaboration.svg)
