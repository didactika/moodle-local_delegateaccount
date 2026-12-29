---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actores

| Actor | Tipo | Objetivo | Casos de uso relacionados |
| --- | --- | --- | --- |
| Gestor | Primario | Quien decide quién puede actuar como quién: crea, edita, revoca y revisa delegaciones, con `local/delegateaccount:manage` o la capacidad de cada acción. | [UC-001](./use-cases/createDelegations/README.md), [UC-004](./use-cases/revokeDelegations/README.md), [UC-005](./use-cases/reviewActivity/README.md), [UC-006](./use-cases/editDelegations/README.md), [UC-007](./use-cases/findDelegations/README.md), [UC-008](./use-cases/openDelegation/README.md) |
| Administrador | Primario | Quien establece los límites, las notificaciones y los permisos de sesión del sitio. | [UC-003](./use-cases/editSessionPermissions/README.md), [UC-011](./use-cases/changePermissions/README.md), [UC-013](./use-cases/testNotification/README.md), [UC-014](./use-cases/setSiteLimits/README.md), [UC-015](./use-cases/configureNotifications/README.md) |
| Usuario autorizado | Primario | Quien trabaja en una cuenta que se le ha delegado: un administrador del sitio, o alguien con `local/delegateaccount:use`. | [UC-002](./use-cases/openDelegatedAccount/README.md), [UC-009](./use-cases/findAccounts/README.md) |
| Integración | Externo | Otro sistema que lee y cambia delegaciones con el token de un usuario. | [UC-016](./use-cases/syncDelegations/README.md) |
| Sistema | Sistema | Moodle, que inicia cada petición, entrega los mensajes, elimina cuentas y pide los datos de las personas. | [UC-010](./use-cases/verifySession/README.md), [UC-012](./use-cases/notifyPeople/README.md), [UC-017](./use-cases/exportUserData/README.md), [UC-018](./use-cases/deleteUserData/README.md), [UC-019](./use-cases/revokeDeletedAccount/README.md), [UC-020](./use-cases/purgeHistory/README.md) |
