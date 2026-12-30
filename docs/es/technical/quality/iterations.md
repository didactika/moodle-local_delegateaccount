---
id: ITP
status: draft
origin: code
sourceOfTruth: code
---

# Plan de iteraciones

La primera versión delegaba cuentas durante un periodo. Las siguientes deciden qué puede hacer una sesión delegada y la terminan antes.

| Iteración | Casos de uso | Riesgos | Terminada cuando |
| --- | --- | --- | --- |
| 1.0.0-m405 | createDelegations, openDelegatedAccount, verifySession, editDelegations, revokeDelegations, findAccounts, reviewActivity, notifyPeople, configureNotifications, setSiteLimits, syncDelegations, exportUserData, deleteUserData | R-001, R-004, R-005 | Publicada el 14-10-2026. |
| 1.1.0-m405 | editSessionPermissions, changePermissions, findDelegations, openDelegation | R-002, R-003, R-006 | Publicada el 06-11-2026, con los permisos de sesión. |
| 1.2.0-m405 | revokeDelegations, editSessionPermissions | R-001, R-002 | Publicada el 11-11-2026: una revocación termina las sesiones abiertas, y solo los administradores permiten una capacidad. |
| 1.3.5-m405 | revokeDeletedAccount, testNotification | R-001 | Publicada el 10-12-2026: eliminar una cuenta revoca sus delegaciones. |
| 1.4.0-m405 | purgeHistory | R-001 | Las delegaciones terminadas antiguas se eliminan pasados los días que elija el sitio. |
