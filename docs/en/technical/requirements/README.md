---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements

## Index

- [Vision](./vision.md)
- [Actors](./actors.md)
- [Requirements catalogue](./requirements.md)

## Use cases

<!-- use-cases:start -->

20 use cases, 5 actors.

| ID | Use case | Actor | Package | Requirement | Analysis | Design | Implementation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Create delegations](./use-cases/createDelegations/README.md) | [Manager](./context-manager.svg) | Delegations | RF-001, RF-007 | [card](../analysis/use-cases/createDelegations/README.md) | [card](../design/use-cases/createDelegations/README.md) | [card](../implementation/use-cases/createDelegations/README.md) | draft |
| UC-002 | [Open a delegated account](./use-cases/openDelegatedAccount/README.md) | Authorised user | Sessions | RF-003 | [card](../analysis/use-cases/openDelegatedAccount/README.md) | [card](../design/use-cases/openDelegatedAccount/README.md) | [card](../implementation/use-cases/openDelegatedAccount/README.md) | draft |
| UC-003 | [Edit session permissions](./use-cases/editSessionPermissions/README.md) | [Administrator](./context-administrator.svg) | Permissions | RF-005 | [card](../analysis/use-cases/editSessionPermissions/README.md) | [card](../design/use-cases/editSessionPermissions/README.md) | [card](../implementation/use-cases/editSessionPermissions/README.md) | draft |
| UC-004 | [Revoke delegations](./use-cases/revokeDelegations/README.md) | [Manager](./context-manager.svg) | Delegations | RF-002, RF-007 | [card](../analysis/use-cases/revokeDelegations/README.md) | [card](../design/use-cases/revokeDelegations/README.md) | [card](../implementation/use-cases/revokeDelegations/README.md) | draft |
| UC-005 | [Review the activity of a delegation](./use-cases/reviewActivity/README.md) | [Manager](./context-manager.svg) | Audit | RF-006 | [card](../analysis/use-cases/reviewActivity/README.md) | [card](../design/use-cases/reviewActivity/README.md) | [card](../implementation/use-cases/reviewActivity/README.md) | draft |
| UC-006 | [Edit the period of delegations](./use-cases/editDelegations/README.md) | [Manager](./context-manager.svg) | Delegations | RF-010 | [card](../analysis/use-cases/editDelegations/README.md) | [card](../design/use-cases/editDelegations/README.md) | [card](../implementation/use-cases/editDelegations/README.md) | draft |
| UC-007 | [Find people and delegations](./use-cases/findDelegations/README.md) | [Manager](./context-manager.svg) | Delegations | RF-008 | [card](../analysis/use-cases/findDelegations/README.md) | [card](../design/use-cases/findDelegations/README.md) | [card](../implementation/use-cases/findDelegations/README.md) | draft |
| UC-008 | [Open a delegation](./use-cases/openDelegation/README.md) | [Manager](./context-manager.svg) | Audit | RF-009 | [card](../analysis/use-cases/openDelegation/README.md) | [card](../design/use-cases/openDelegation/README.md) | [card](../implementation/use-cases/openDelegation/README.md) | draft |
| UC-009 | [Find my delegated accounts](./use-cases/findAccounts/README.md) | Authorised user | Sessions | RF-011, RF-012 | [card](../analysis/use-cases/findAccounts/README.md) | [card](../design/use-cases/findAccounts/README.md) | [card](../implementation/use-cases/findAccounts/README.md) | draft |
| UC-010 | [Verify a delegated session](./use-cases/verifySession/README.md) | [System](./context-system.svg) | Sessions | RF-004 | [card](../analysis/use-cases/verifySession/README.md) | [card](../design/use-cases/verifySession/README.md) | [card](../implementation/use-cases/verifySession/README.md) | draft |
| UC-011 | [Change the permissions of several delegations](./use-cases/changePermissions/README.md) | [Administrator](./context-administrator.svg) | Permissions | RF-013 | [card](../analysis/use-cases/changePermissions/README.md) | [card](../design/use-cases/changePermissions/README.md) | [card](../implementation/use-cases/changePermissions/README.md) | draft |
| UC-012 | [Notify the people of a delegation](./use-cases/notifyPeople/README.md) | [System](./context-system.svg) | Notifications | RF-007 | [card](../analysis/use-cases/notifyPeople/README.md) | [card](../design/use-cases/notifyPeople/README.md) | [card](../implementation/use-cases/notifyPeople/README.md) | draft |
| UC-013 | [Send a test notification](./use-cases/testNotification/README.md) | [Administrator](./context-administrator.svg) | Notifications | RF-016 | [card](../analysis/use-cases/testNotification/README.md) | [card](../design/use-cases/testNotification/README.md) | [card](../implementation/use-cases/testNotification/README.md) | draft |
| UC-014 | [Set the limits of the site](./use-cases/setSiteLimits/README.md) | [Administrator](./context-administrator.svg) | Settings | RF-014 | [card](../analysis/use-cases/setSiteLimits/README.md) | [card](../design/use-cases/setSiteLimits/README.md) | [card](../implementation/use-cases/setSiteLimits/README.md) | draft |
| UC-015 | [Configure the notifications](./use-cases/configureNotifications/README.md) | [Administrator](./context-administrator.svg) | Notifications | RF-015 | [card](../analysis/use-cases/configureNotifications/README.md) | [card](../design/use-cases/configureNotifications/README.md) | [card](../implementation/use-cases/configureNotifications/README.md) | draft |
| UC-016 | [Sync delegations with another system](./use-cases/syncDelegations/README.md) | [Integration](./context-integration.svg) | Integration | RF-017 | [card](../analysis/use-cases/syncDelegations/README.md) | [card](../design/use-cases/syncDelegations/README.md) | [card](../implementation/use-cases/syncDelegations/README.md) | draft |
| UC-017 | [Export the data of a person](./use-cases/exportUserData/README.md) | [System](./context-system.svg) | Privacy | RF-018 | [card](../analysis/use-cases/exportUserData/README.md) | [card](../design/use-cases/exportUserData/README.md) | [card](../implementation/use-cases/exportUserData/README.md) | draft |
| UC-018 | [Delete the data of a person](./use-cases/deleteUserData/README.md) | [System](./context-system.svg) | Privacy | RF-019 | [card](../analysis/use-cases/deleteUserData/README.md) | [card](../design/use-cases/deleteUserData/README.md) | [card](../implementation/use-cases/deleteUserData/README.md) | draft |
| UC-019 | [Revoke the delegations of a deleted account](./use-cases/revokeDeletedAccount/README.md) | [System](./context-system.svg) | Delegations | RF-020 | [card](../analysis/use-cases/revokeDeletedAccount/README.md) | [card](../design/use-cases/revokeDeletedAccount/README.md) | [card](../implementation/use-cases/revokeDeletedAccount/README.md) | draft |
| UC-020 | [Delete old ended delegations](./use-cases/purgeHistory/README.md) | [System](./context-system.svg) | Delegations | RF-021 | [card](../analysis/use-cases/purgeHistory/README.md) | [card](../design/use-cases/purgeHistory/README.md) | [card](../implementation/use-cases/purgeHistory/README.md) | draft |

### Use-case diagram

![Use cases](./use-case-overview.svg)

### By actor

#### Administrator

![Administrator](./use-cases-administrator.svg)

#### Authorised user

![Authorised user](./use-cases-authoriseduser.svg)

#### Integration

![Integration](./use-cases-integration.svg)

#### Manager

![Manager](./use-cases-manager.svg)

#### System

![System](./use-cases-system.svg)

### By package

#### Delegations

![Delegations](./use-cases-package_delegations.svg)

#### Sessions

![Sessions](./use-cases-package_sessions.svg)

#### Permissions

![Permissions](./use-cases-package_permissions.svg)

#### Audit

![Audit](./use-cases-package_audit.svg)

#### Notifications

![Notifications](./use-cases-package_notifications.svg)

#### Settings

![Settings](./use-cases-package_settings.svg)

#### Integration

![Integration](./use-cases-package_integration.svg)

#### Privacy

![Privacy](./use-cases-package_privacy.svg)

<!-- use-cases:end -->

## Conventions

- The context diagram of an actor shows the situations it can be in; each arrow is a use case.
- The specification of a use case is a conversation between the actor and the system: the thick line is the main flow, the dashed one an alternative and the dotted one the way out. The codes `A1`, `A2`... are those of its alternative flows.
