---
id: UC-010
name: verifySession
title: Verificar una sesión delegada
actor: System
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
entryPoints:
interface: api
---

# UC-010 Verificar una sesión delegada

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/verifySession/README.md) | [Diseño](../../../design/use-cases/verifySession/README.md) | [Implementación](../../../implementation/use-cases/verifySession/README.md) | [Pruebas](../../../implementation/use-cases/verifySession/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Sesiones |
| Objetivo | Terminar una sesión en cuanto su delegación deja de permitirla. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-004 |
| Entidades del dominio | Sesión delegada, Delegación, Usuario autorizado, Cuenta delegada, Permiso de sesión |

## Contexto

Sucede al principio de cada petición web, antes de que otro plugin compruebe un permiso.

Cómo se hace: [Cómo se decide el acceso](page:concepts/how-access-is-decided).

## Precondiciones

- El plugin está instalado y no hay ninguna actualización en marcha.

## Postcondiciones

- Éxito: La sesión sigue con los permisos de su delegación, o ha terminado.
- Fallo: La petición sigue y el fallo queda anotado para desarrolladores.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Inicia una petición. | Comprueba la persona, la delegación y la cuenta de la sesión. |
| 2 | Sigue con la página. | Aplica los permisos de sesión y registra el último uso. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La sesión no se abrió con una delegación. | No hace nada. | Fin |
| A2 | 1 | La delegación se revocó o caducó, la persona perdió el permiso, o la cuenta ya no se puede usar. | Cierra la sesión de la persona y lo explica en la página de acceso. | Fin |
| A3 | 1 | Era una petición de un script de la página. | Termina la sesión sin redirigir. | Fin |
| A4 | 1 | Moodle ha cambiado el identificador de la sesión. | Guarda el nuevo, para que una revocación pueda terminarla. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | El acceso se comprueba cada vez que se pide: la persona está activa y tiene el permiso, la delegación está activa y la cuenta está disponible. |
| RN-006 | Una sesión delegada que ya no se permite termina en su siguiente petición. |
| RN-007 | Los permisos de sesión se aplican a las sesiones abiertas desde su página siguiente, en cada petición. |
| RN-027 | El último uso de una delegación se registra como máximo una vez por minuto, y un script de una página no cuenta. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
