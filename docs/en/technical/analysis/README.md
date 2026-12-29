---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Analysis

## Analysis classes

Each use case has one boundary. Each main concept has a control, the only one that changes it. A boundary talks to controls, never to the concepts.

![Analysis classes](./class-diagram.svg)

### Delegations

![Analysis classes of Delegations](./class-diagram-delegations.svg)

### Sessions

![Analysis classes of Sessions](./class-diagram-sessions.svg)

### Permissions

![Analysis classes of Permissions](./class-diagram-permissions.svg)

### Audit

![Analysis classes of Audit](./class-diagram-audit.svg)

### Notifications

![Analysis classes of Notifications](./class-diagram-notifications.svg)

### Settings

![Analysis classes of Settings](./class-diagram-settings.svg)

### Integration

![Analysis classes of Integration](./class-diagram-integration.svg)

### Privacy

![Analysis classes of Privacy](./class-diagram-privacy.svg)

## Use-case realizations

| ID | Use case | Collaboration |
| --- | --- | --- |
| UC-001 | [Create delegations](./use-cases/createDelegations/README.md) | [collaboration](./use-cases/createDelegations/collaboration.svg) |
| UC-002 | [Open a delegated account](./use-cases/openDelegatedAccount/README.md) | [collaboration](./use-cases/openDelegatedAccount/collaboration.svg) |
| UC-003 | [Edit session permissions](./use-cases/editSessionPermissions/README.md) | [collaboration](./use-cases/editSessionPermissions/collaboration.svg) |
| UC-004 | [Revoke delegations](./use-cases/revokeDelegations/README.md) | [collaboration](./use-cases/revokeDelegations/collaboration.svg) |
| UC-005 | [Review the activity of a delegation](./use-cases/reviewActivity/README.md) | [collaboration](./use-cases/reviewActivity/collaboration.svg) |
| UC-006 | [Edit the period of delegations](./use-cases/editDelegations/README.md) | [collaboration](./use-cases/editDelegations/collaboration.svg) |
| UC-007 | [Find people and delegations](./use-cases/findDelegations/README.md) | [collaboration](./use-cases/findDelegations/collaboration.svg) |
| UC-008 | [Open a delegation](./use-cases/openDelegation/README.md) | [collaboration](./use-cases/openDelegation/collaboration.svg) |
| UC-009 | [Find my delegated accounts](./use-cases/findAccounts/README.md) | [collaboration](./use-cases/findAccounts/collaboration.svg) |
| UC-010 | [Verify a delegated session](./use-cases/verifySession/README.md) | [collaboration](./use-cases/verifySession/collaboration.svg) |
| UC-011 | [Change the permissions of several delegations](./use-cases/changePermissions/README.md) | [collaboration](./use-cases/changePermissions/collaboration.svg) |
| UC-012 | [Notify the people of a delegation](./use-cases/notifyPeople/README.md) | [collaboration](./use-cases/notifyPeople/collaboration.svg) |
| UC-013 | [Send a test notification](./use-cases/testNotification/README.md) | [collaboration](./use-cases/testNotification/collaboration.svg) |
| UC-014 | [Set the limits of the site](./use-cases/setSiteLimits/README.md) | [collaboration](./use-cases/setSiteLimits/collaboration.svg) |
| UC-015 | [Configure the notifications](./use-cases/configureNotifications/README.md) | [collaboration](./use-cases/configureNotifications/collaboration.svg) |
| UC-016 | [Sync delegations with another system](./use-cases/syncDelegations/README.md) | [collaboration](./use-cases/syncDelegations/collaboration.svg) |
| UC-017 | [Export the data of a person](./use-cases/exportUserData/README.md) | [collaboration](./use-cases/exportUserData/collaboration.svg) |
| UC-018 | [Delete the data of a person](./use-cases/deleteUserData/README.md) | [collaboration](./use-cases/deleteUserData/collaboration.svg) |
| UC-019 | [Revoke the delegations of a deleted account](./use-cases/revokeDeletedAccount/README.md) | [collaboration](./use-cases/revokeDeletedAccount/collaboration.svg) |
| UC-020 | [Delete old ended delegations](./use-cases/purgeHistory/README.md) | [collaboration](./use-cases/purgeHistory/collaboration.svg) |
