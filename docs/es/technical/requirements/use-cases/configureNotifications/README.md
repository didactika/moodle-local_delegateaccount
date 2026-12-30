---
id: UC-015
name: configureNotifications
title: Configurar las notificaciones
actor: Administrator
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015
includes:
extends:
entryPoints:
interface: screens
---

# UC-015 Configurar las notificaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/configureNotifications/README.md) | [Diseño](../../../design/use-cases/configureNotifications/README.md) | [Implementación](../../../implementation/use-cases/configureNotifications/README.md) | [Pruebas](../../../implementation/use-cases/configureNotifications/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Notificaciones |
| Objetivo | Decidir a quién se avisa de una delegación, cuándo y con qué palabras. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-015 |
| Entidades del dominio | Notificación |

## Contexto

Cada mensaje tiene su propio texto para cada destinatario, para el acceso concedido y el revocado, y para cada idioma del sitio. Un texto vacío usa el incluido.

Cómo se hace: [Configurar las notificaciones](page:guides/administrators/set-up-notifications).

## Precondiciones

- La persona tiene `moodle/site:config`.

## Postcondiciones

- Éxito: Las siguientes notificaciones siguen la política y usan los textos.
- Fallo: Los ajustes quedan como estaban.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre la pestaña **Notificaciones** y elige la política, los destinatarios y si se notifica una revocación. | Muestra solo los ajustes que la política usa. |
| 2 | Abre la pestaña **Mensajes**, elige el mensaje y el idioma, y escribe el asunto y el texto. | Comprueba los marcadores y guarda. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La política es no notificar nunca. | Oculta el resto de los ajustes. | Fin |
| A2 | 2 | Un texto tiene un marcador que no existe. | Dice cuál es y no guarda ese texto. | Paso 2 |
| A3 | 2 | El texto está vacío. | Usa el texto incluido en el idioma del destinatario. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-021 | La política del sitio decide antes que la elección de una delegación, y una revocación se notifica solo cuando el sitio lo indica. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
