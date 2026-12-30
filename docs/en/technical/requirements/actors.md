---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actors

| Actor | Type | Goal | Related use cases |
| --- | --- | --- | --- |
| Manager | Primary | Who decides who may act as whom: creates, edits, revokes and reviews delegations, with `local/delegateaccount:manage` or the capability of each action. | [UC-001](./use-cases/createDelegations/README.md), [UC-004](./use-cases/revokeDelegations/README.md), [UC-005](./use-cases/reviewActivity/README.md), [UC-006](./use-cases/editDelegations/README.md), [UC-007](./use-cases/findDelegations/README.md), [UC-008](./use-cases/openDelegation/README.md) |
| Administrator | Primary | Who sets the limits, the notifications and the session permissions of the site. | [UC-003](./use-cases/editSessionPermissions/README.md), [UC-011](./use-cases/changePermissions/README.md), [UC-013](./use-cases/testNotification/README.md), [UC-014](./use-cases/setSiteLimits/README.md), [UC-015](./use-cases/configureNotifications/README.md) |
| Authorised user | Primary | Who works in an account delegated to them: a site administrator, or someone with `local/delegateaccount:use`. | [UC-002](./use-cases/openDelegatedAccount/README.md), [UC-009](./use-cases/findAccounts/README.md) |
| Integration | External | Another system that reads and changes delegations with the token of a user. | [UC-016](./use-cases/syncDelegations/README.md) |
| System | System | Moodle, which starts each request, delivers the messages, deletes accounts and asks for the data of people. | [UC-010](./use-cases/verifySession/README.md), [UC-012](./use-cases/notifyPeople/README.md), [UC-017](./use-cases/exportUserData/README.md), [UC-018](./use-cases/deleteUserData/README.md), [UC-019](./use-cases/revokeDeletedAccount/README.md), [UC-020](./use-cases/purgeHistory/README.md) |
