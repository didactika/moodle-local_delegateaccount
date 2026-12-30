---
id: UC-009
name: findAccounts
title: Buscar mis cuentas delegadas
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Buscar mis cuentas delegadas — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findAccounts/README.md) | **Análisis** | [Diseño](../../../design/use-cases/findAccounts/README.md) | [Implementación](../../../implementation/use-cases/findAccounts/README.md) | [Pruebas](../../../implementation/use-cases/findAccounts/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/findAccounts/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| FindAccountsView | frontera | La página que usa el actor. |
| SessionController | control | Abre, verifica y termina las sesiones delegadas. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Cuenta delegada | entidad | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `listAccounts` no devuelve ninguna. |
| A2 | `addMenuLink` lo añade en el servidor. |
| A3 | `isInsideAccount` es verdadero. |

## Colaboración

![Colaboración](./collaboration.svg)
