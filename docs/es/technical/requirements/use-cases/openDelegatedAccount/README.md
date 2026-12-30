---
id: UC-002
name: openDelegatedAccount
title: Abrir una cuenta delegada
actor: AuthorisedUser
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-002 Abrir una cuenta delegada

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openDelegatedAccount/README.md) | [Diseño](../../../design/use-cases/openDelegatedAccount/README.md) | [Implementación](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Pruebas](../../../implementation/use-cases/openDelegatedAccount/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario autorizado |
| Paquete | Sesiones |
| Objetivo | Trabajar en una cuenta que se ha delegado a la persona, y salir de ella. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003 |
| Entidades del dominio | Delegación, Usuario autorizado, Cuenta delegada, Sesión delegada, Permiso de sesión |

## Contexto

El plugin usa el **Entrar como** de Moodle, solo mientras la delegación lo permite. El registro de Moodle guarda cada acción con los dos nombres.

Cómo se hace: [Usar una cuenta delegada](page:guides/teachers/use-a-delegated-account).

## Precondiciones

- La persona es administradora del sitio o tiene `local/delegateaccount:use`.
- La delegación está activa.

## Postcondiciones

- Éxito: La persona está en la cuenta, con los permisos de sesión de la delegación, y queda registrado el último uso.
- Fallo: La persona sigue en su propia cuenta y ve el motivo.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Cuentas delegadas** en el menú de usuario y elige una cuenta. | Comprueba de nuevo la persona, la delegación y la cuenta, e inicia la sesión en la cuenta, en su Área personal. |
| 2 | Trabaja en la cuenta y cierra la sesión. | Termina la sesión. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La delegación ya no está activa, o la persona ha perdido el permiso. | Vuelve a **Mis cuentas delegadas** y dice que no se permite el acceso. | Fin |
| A2 | 1 | La cuenta está suspendida o eliminada, o es la de invitado. | Vuelve y dice que no se puede usar. | Fin |
| A3 | 1 | La cuenta es de un administrador del sitio y están protegidas. | Vuelve y dice que no se puede delegar. | Fin |
| A4 | 1 | La persona ya ha iniciado sesión como otra. | Pide volver antes a su propia cuenta. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no ha llegado su fin. |
| RN-003 | El acceso se comprueba cada vez que se pide: la persona está activa y tiene el permiso, la delegación está activa y la cuenta está disponible. |
| RN-004 | La cuenta de un administrador del sitio no se puede delegar ni abrir mientras el sitio las protege. |
| RN-026 | Durante una sesión delegada, la persona entra en los cursos en los que puede entrar la cuenta, aunque no pudiera con la suya. |
| RN-027 | El último uso de una delegación se registra como máximo una vez por minuto, y un script de una página no cuenta. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
