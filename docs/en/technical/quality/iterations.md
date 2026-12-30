---
id: ITP
status: draft
origin: code
sourceOfTruth: code
---

# Iteration plan

The first release delegated accounts for a period. The next ones decide what a delegated session may do and end it sooner.

| Iteration | Use cases | Risks | Done when |
| --- | --- | --- | --- |
| 1.0.0-m405 | createDelegations, openDelegatedAccount, verifySession, editDelegations, revokeDelegations, findAccounts, reviewActivity, notifyPeople, configureNotifications, setSiteLimits, syncDelegations, exportUserData, deleteUserData | R-001, R-004, R-005 | Released on 2026-10-14. |
| 1.1.0-m405 | editSessionPermissions, changePermissions, findDelegations, openDelegation | R-002, R-003, R-006 | Released on 2026-11-06, with the session permissions. |
| 1.2.0-m405 | revokeDelegations, editSessionPermissions | R-001, R-002 | Released on 2026-11-11: a revocation ends the open sessions, and only administrators allow a capability. |
| 1.3.5-m405 | revokeDeletedAccount, testNotification | R-001 | Released on 2026-12-10: deleting an account revokes its delegations. |
| 1.4.0-m405 | purgeHistory | R-001 | The old ended delegations are deleted after the days the site chooses. |
