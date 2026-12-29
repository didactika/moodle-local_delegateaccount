---
id: UC-013
name: testNotification
title: Enviar una notificación de prueba
actor: Administrator
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes:
extends:
entryPoints:
interface: screens
---

# UC-013 Enviar una notificación de prueba

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/testNotification/README.md) | [Diseño](../../../design/use-cases/testNotification/README.md) | [Implementación](../../../implementation/use-cases/testNotification/README.md) | [Pruebas](../../../implementation/use-cases/testNotification/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Notificaciones |
| Objetivo | Ver los mensajes guardados como los leería cada destinatario. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-016 |
| Entidades del dominio | Notificación |

## Contexto

Los mensajes llegan solo a quien envía la prueba, con nombres y fechas inventados.

Cómo se hace: [Configurar las notificaciones](page:guides/administrators/set-up-notifications).

## Precondiciones

- La persona tiene `moodle/site:config`.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: La persona recibe dos mensajes, uno por cada destinatario.
- Fallo: La página dice que no se envió nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Enviar una notificación de prueba** en los ajustes. | Muestra los idiomas del sitio y las dos notificaciones: acceso concedido y acceso revocado. |
| 2 | Elige ambos y envía. | Envía el mensaje del usuario autorizado y el de la cuenta delegada, y dice cuántos se enviaron. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | La persona cancela. | Vuelve a los ajustes. | Fin |
| A2 | 2 | Moodle no entrega ninguno. | Lo dice. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-021 | La política del sitio decide antes que la elección de una delegación, y una revocación se notifica solo cuando el sitio lo indica. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
