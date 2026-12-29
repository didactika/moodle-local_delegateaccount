---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Análisis

## Clases de análisis

Cada caso de uso tiene una frontera. Cada concepto principal tiene un control, que es el único que lo cambia. Una frontera habla con controles, nunca con los conceptos.

![Clases de análisis](./class-diagram.svg)

### Delegaciones

![Clases de análisis de Delegaciones](./class-diagram-delegations.svg)

### Sesiones

![Clases de análisis de Sesiones](./class-diagram-sessions.svg)

### Permisos

![Clases de análisis de Permisos](./class-diagram-permissions.svg)

### Auditoría

![Clases de análisis de Auditoría](./class-diagram-audit.svg)

### Notificaciones

![Clases de análisis de Notificaciones](./class-diagram-notifications.svg)

### Ajustes

![Clases de análisis de Ajustes](./class-diagram-settings.svg)

### Integración

![Clases de análisis de Integración](./class-diagram-integration.svg)

### Privacidad

![Clases de análisis de Privacidad](./class-diagram-privacy.svg)

## Realizaciones de casos de uso

| ID | Caso de uso | Colaboración |
| --- | --- | --- |
| UC-001 | [Crear delegaciones](./use-cases/createDelegations/README.md) | [colaboración](./use-cases/createDelegations/collaboration.svg) |
| UC-002 | [Abrir una cuenta delegada](./use-cases/openDelegatedAccount/README.md) | [colaboración](./use-cases/openDelegatedAccount/collaboration.svg) |
| UC-003 | [Editar los permisos de sesión](./use-cases/editSessionPermissions/README.md) | [colaboración](./use-cases/editSessionPermissions/collaboration.svg) |
| UC-004 | [Revocar delegaciones](./use-cases/revokeDelegations/README.md) | [colaboración](./use-cases/revokeDelegations/collaboration.svg) |
| UC-005 | [Revisar la actividad de una delegación](./use-cases/reviewActivity/README.md) | [colaboración](./use-cases/reviewActivity/collaboration.svg) |
| UC-006 | [Editar el periodo de delegaciones](./use-cases/editDelegations/README.md) | [colaboración](./use-cases/editDelegations/collaboration.svg) |
| UC-007 | [Buscar personas y delegaciones](./use-cases/findDelegations/README.md) | [colaboración](./use-cases/findDelegations/collaboration.svg) |
| UC-008 | [Abrir una delegación](./use-cases/openDelegation/README.md) | [colaboración](./use-cases/openDelegation/collaboration.svg) |
| UC-009 | [Buscar mis cuentas delegadas](./use-cases/findAccounts/README.md) | [colaboración](./use-cases/findAccounts/collaboration.svg) |
| UC-010 | [Verificar una sesión delegada](./use-cases/verifySession/README.md) | [colaboración](./use-cases/verifySession/collaboration.svg) |
| UC-011 | [Cambiar los permisos de varias delegaciones](./use-cases/changePermissions/README.md) | [colaboración](./use-cases/changePermissions/collaboration.svg) |
| UC-012 | [Notificar a las personas de una delegación](./use-cases/notifyPeople/README.md) | [colaboración](./use-cases/notifyPeople/collaboration.svg) |
| UC-013 | [Enviar una notificación de prueba](./use-cases/testNotification/README.md) | [colaboración](./use-cases/testNotification/collaboration.svg) |
| UC-014 | [Establecer los límites del sitio](./use-cases/setSiteLimits/README.md) | [colaboración](./use-cases/setSiteLimits/collaboration.svg) |
| UC-015 | [Configurar las notificaciones](./use-cases/configureNotifications/README.md) | [colaboración](./use-cases/configureNotifications/collaboration.svg) |
| UC-016 | [Sincronizar delegaciones con otro sistema](./use-cases/syncDelegations/README.md) | [colaboración](./use-cases/syncDelegations/collaboration.svg) |
| UC-017 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [colaboración](./use-cases/exportUserData/collaboration.svg) |
| UC-018 | [Eliminar los datos de una persona](./use-cases/deleteUserData/README.md) | [colaboración](./use-cases/deleteUserData/collaboration.svg) |
| UC-019 | [Revocar las delegaciones de una cuenta eliminada](./use-cases/revokeDeletedAccount/README.md) | [colaboración](./use-cases/revokeDeletedAccount/collaboration.svg) |
| UC-020 | [Eliminar las delegaciones terminadas antiguas](./use-cases/purgeHistory/README.md) | [colaboración](./use-cases/purgeHistory/collaboration.svg) |
