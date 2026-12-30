---
id: UC-012
name: notifyPeople
title: Notificar a las personas de una delegación
actor: System
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007
includes:
extends:
entryPoints:
interface: api
---

# UC-012 Notificar a las personas de una delegación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/notifyPeople/README.md) | [Diseño](../../../design/use-cases/notifyPeople/README.md) | [Implementación](../../../implementation/use-cases/notifyPeople/README.md) | [Pruebas](../../../implementation/use-cases/notifyPeople/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Notificaciones |
| Objetivo | Decir a las personas implicadas que un acceso ha empezado o ha terminado. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-007 |
| Entidades del dominio | Notificación, Delegación, Usuario autorizado, Cuenta delegada |

## Contexto

Sigue a la creación y a la revocación de una delegación. El usuario autorizado y la cuenta delegada reciben mensajes distintos, cada uno en el idioma de quien lo lee.

Cómo se hace: [Configurar las notificaciones](page:guides/administrators/set-up-notifications).

## Precondiciones

- La delegación ya está guardada.

## Postcondiciones

- Éxito: Cada destinatario tiene el mensaje en Moodle, y la delegación guarda cuándo se envió.
- Fallo: La delegación queda como está, sin mensaje.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Dice que una delegación se ha creado o revocado. | Elige los destinatarios y escribe el mensaje de cada uno, con el texto del sitio o el incluido. |
| 2 | Entrega los mensajes como ha elegido cada persona. | Registra cuándo se notificó la delegación. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El sitio o la delegación dicen que no se notifique nunca. | No envía nada. | Fin |
| A2 | 1 | Es una revocación y el sitio no las notifica. | No envía nada. | Fin |
| A3 | 1 | El idioma de un destinatario ya no está instalado. | Escribe el mensaje en el idioma del sitio. | Paso 2 |
| A4 | 2 | Un mensaje no se puede entregar. | Sigue con el destinatario siguiente. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-021 | La política del sitio decide antes que la elección de una delegación, y una revocación se notifica solo cuando el sitio lo indica. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
