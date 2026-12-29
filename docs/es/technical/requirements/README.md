---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requisitos

## Índice

- [Visión](./vision.md)
- [Actores](./actors.md)
- [Catálogo de requisitos](./requirements.md)

## Casos de uso

<!-- use-cases:start -->

20 casos de uso, 5 actores.

| ID | Caso de uso | Actor | Paquete | Requisito | Análisis | Diseño | Implementación | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Crear delegaciones](./use-cases/createDelegations/README.md) | [Gestor](./context-manager.svg) | Delegaciones | RF-001, RF-007 | [ficha](../analysis/use-cases/createDelegations/README.md) | [ficha](../design/use-cases/createDelegations/README.md) | [ficha](../implementation/use-cases/createDelegations/README.md) | borrador |
| UC-002 | [Abrir una cuenta delegada](./use-cases/openDelegatedAccount/README.md) | Usuario autorizado | Sesiones | RF-003 | [ficha](../analysis/use-cases/openDelegatedAccount/README.md) | [ficha](../design/use-cases/openDelegatedAccount/README.md) | [ficha](../implementation/use-cases/openDelegatedAccount/README.md) | borrador |
| UC-003 | [Editar los permisos de sesión](./use-cases/editSessionPermissions/README.md) | [Administrador](./context-administrator.svg) | Permisos | RF-005 | [ficha](../analysis/use-cases/editSessionPermissions/README.md) | [ficha](../design/use-cases/editSessionPermissions/README.md) | [ficha](../implementation/use-cases/editSessionPermissions/README.md) | borrador |
| UC-004 | [Revocar delegaciones](./use-cases/revokeDelegations/README.md) | [Gestor](./context-manager.svg) | Delegaciones | RF-002, RF-007 | [ficha](../analysis/use-cases/revokeDelegations/README.md) | [ficha](../design/use-cases/revokeDelegations/README.md) | [ficha](../implementation/use-cases/revokeDelegations/README.md) | borrador |
| UC-005 | [Revisar la actividad de una delegación](./use-cases/reviewActivity/README.md) | [Gestor](./context-manager.svg) | Auditoría | RF-006 | [ficha](../analysis/use-cases/reviewActivity/README.md) | [ficha](../design/use-cases/reviewActivity/README.md) | [ficha](../implementation/use-cases/reviewActivity/README.md) | borrador |
| UC-006 | [Editar el periodo de delegaciones](./use-cases/editDelegations/README.md) | [Gestor](./context-manager.svg) | Delegaciones | RF-010 | [ficha](../analysis/use-cases/editDelegations/README.md) | [ficha](../design/use-cases/editDelegations/README.md) | [ficha](../implementation/use-cases/editDelegations/README.md) | borrador |
| UC-007 | [Buscar personas y delegaciones](./use-cases/findDelegations/README.md) | [Gestor](./context-manager.svg) | Delegaciones | RF-008 | [ficha](../analysis/use-cases/findDelegations/README.md) | [ficha](../design/use-cases/findDelegations/README.md) | [ficha](../implementation/use-cases/findDelegations/README.md) | borrador |
| UC-008 | [Abrir una delegación](./use-cases/openDelegation/README.md) | [Gestor](./context-manager.svg) | Auditoría | RF-009 | [ficha](../analysis/use-cases/openDelegation/README.md) | [ficha](../design/use-cases/openDelegation/README.md) | [ficha](../implementation/use-cases/openDelegation/README.md) | borrador |
| UC-009 | [Buscar mis cuentas delegadas](./use-cases/findAccounts/README.md) | Usuario autorizado | Sesiones | RF-011, RF-012 | [ficha](../analysis/use-cases/findAccounts/README.md) | [ficha](../design/use-cases/findAccounts/README.md) | [ficha](../implementation/use-cases/findAccounts/README.md) | borrador |
| UC-010 | [Verificar una sesión delegada](./use-cases/verifySession/README.md) | [Sistema](./context-system.svg) | Sesiones | RF-004 | [ficha](../analysis/use-cases/verifySession/README.md) | [ficha](../design/use-cases/verifySession/README.md) | [ficha](../implementation/use-cases/verifySession/README.md) | borrador |
| UC-011 | [Cambiar los permisos de varias delegaciones](./use-cases/changePermissions/README.md) | [Administrador](./context-administrator.svg) | Permisos | RF-013 | [ficha](../analysis/use-cases/changePermissions/README.md) | [ficha](../design/use-cases/changePermissions/README.md) | [ficha](../implementation/use-cases/changePermissions/README.md) | borrador |
| UC-012 | [Notificar a las personas de una delegación](./use-cases/notifyPeople/README.md) | [Sistema](./context-system.svg) | Notificaciones | RF-007 | [ficha](../analysis/use-cases/notifyPeople/README.md) | [ficha](../design/use-cases/notifyPeople/README.md) | [ficha](../implementation/use-cases/notifyPeople/README.md) | borrador |
| UC-013 | [Enviar una notificación de prueba](./use-cases/testNotification/README.md) | [Administrador](./context-administrator.svg) | Notificaciones | RF-016 | [ficha](../analysis/use-cases/testNotification/README.md) | [ficha](../design/use-cases/testNotification/README.md) | [ficha](../implementation/use-cases/testNotification/README.md) | borrador |
| UC-014 | [Establecer los límites del sitio](./use-cases/setSiteLimits/README.md) | [Administrador](./context-administrator.svg) | Ajustes | RF-014 | [ficha](../analysis/use-cases/setSiteLimits/README.md) | [ficha](../design/use-cases/setSiteLimits/README.md) | [ficha](../implementation/use-cases/setSiteLimits/README.md) | borrador |
| UC-015 | [Configurar las notificaciones](./use-cases/configureNotifications/README.md) | [Administrador](./context-administrator.svg) | Notificaciones | RF-015 | [ficha](../analysis/use-cases/configureNotifications/README.md) | [ficha](../design/use-cases/configureNotifications/README.md) | [ficha](../implementation/use-cases/configureNotifications/README.md) | borrador |
| UC-016 | [Sincronizar delegaciones con otro sistema](./use-cases/syncDelegations/README.md) | [Integración](./context-integration.svg) | Integración | RF-017 | [ficha](../analysis/use-cases/syncDelegations/README.md) | [ficha](../design/use-cases/syncDelegations/README.md) | [ficha](../implementation/use-cases/syncDelegations/README.md) | borrador |
| UC-017 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [Sistema](./context-system.svg) | Privacidad | RF-018 | [ficha](../analysis/use-cases/exportUserData/README.md) | [ficha](../design/use-cases/exportUserData/README.md) | [ficha](../implementation/use-cases/exportUserData/README.md) | borrador |
| UC-018 | [Eliminar los datos de una persona](./use-cases/deleteUserData/README.md) | [Sistema](./context-system.svg) | Privacidad | RF-019 | [ficha](../analysis/use-cases/deleteUserData/README.md) | [ficha](../design/use-cases/deleteUserData/README.md) | [ficha](../implementation/use-cases/deleteUserData/README.md) | borrador |
| UC-019 | [Revocar las delegaciones de una cuenta eliminada](./use-cases/revokeDeletedAccount/README.md) | [Sistema](./context-system.svg) | Delegaciones | RF-020 | [ficha](../analysis/use-cases/revokeDeletedAccount/README.md) | [ficha](../design/use-cases/revokeDeletedAccount/README.md) | [ficha](../implementation/use-cases/revokeDeletedAccount/README.md) | borrador |
| UC-020 | [Eliminar las delegaciones terminadas antiguas](./use-cases/purgeHistory/README.md) | [Sistema](./context-system.svg) | Delegaciones | RF-021 | [ficha](../analysis/use-cases/purgeHistory/README.md) | [ficha](../design/use-cases/purgeHistory/README.md) | [ficha](../implementation/use-cases/purgeHistory/README.md) | borrador |

### Diagrama de casos de uso

![Casos de uso](./use-case-overview.svg)

### Por actor

#### Administrador

![Administrador](./use-cases-administrator.svg)

#### Usuario autorizado

![Usuario autorizado](./use-cases-authoriseduser.svg)

#### Integración

![Integración](./use-cases-integration.svg)

#### Gestor

![Gestor](./use-cases-manager.svg)

#### Sistema

![Sistema](./use-cases-system.svg)

### Por paquete

#### Delegaciones

![Delegaciones](./use-cases-package_delegations.svg)

#### Sesiones

![Sesiones](./use-cases-package_sessions.svg)

#### Permisos

![Permisos](./use-cases-package_permissions.svg)

#### Auditoría

![Auditoría](./use-cases-package_audit.svg)

#### Notificaciones

![Notificaciones](./use-cases-package_notifications.svg)

#### Ajustes

![Ajustes](./use-cases-package_settings.svg)

#### Integración

![Integración](./use-cases-package_integration.svg)

#### Privacidad

![Privacidad](./use-cases-package_privacy.svg)

<!-- use-cases:end -->

## Convenciones

- El diagrama de contexto de un actor muestra las situaciones en que puede estar; cada flecha es un caso de uso.
- La especificación de un caso de uso es una conversación entre el actor y el sistema: la línea gruesa es el flujo principal, la discontinua una alternativa y la punteada el abandono. Los códigos `A1`, `A2`... son los de sus flujos alternativos.
