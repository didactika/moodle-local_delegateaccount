---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Design

## Architecture

Delegate account is a Moodle local plugin with three layers:

- **Entry points**: seven pages, eighteen web services, three hooks, two forms in a window, an observer of the changes of roles and the deleted accounts, the privacy class and one scheduled task.
- **Services**: `manager` holds the rules of the delegations, `session_capabilities` keeps and applies the session permissions, `notification_manager` sends the messages, `permission` says who may do each action, `listing` reads the lists page by page and `environment` says whether the tables are ready.
- **Persistence**: three tables, the settings of the plugin and one cache (`db/caches.php:27`).

Each screen has one script in `amd/src` that calls the web services and draws the templates of the plugin. What the screens share is in `amd/src/local`.

## How an access is decided

1. The person is active and is a site administrator or holds `local/delegateaccount:use`.
2. Their current delegation to the account is active.
3. The account exists, is not suspended, is not the guest and is not of a protected administrator.

The three are read together (`classes/manager.php:328`), when the account is opened and on every request of the session (`classes/manager.php:472`).

## How the session permissions are applied

1. The permissions of the site are joined with those of the delegation, which win (`classes/session_capabilities.php:96`).
2. **Allow** and **Prohibit** go in a role that exists only in the session.
3. **Prevent** goes in a copy of each role of the account, also in its courses (`classes/session_capabilities.php:422`).
4. On the next request everything is taken off and applied again (`classes/session_capabilities.php:482`).

## Design classes

![Packages](./class-diagram.svg)

### Delegations

![Delegations](./class-diagram-delegations.svg)

### Sessions and permissions

![Sessions and permissions](./class-diagram-sessions.svg)

## Components

![Components](./components/components.svg)

## Data model

![Data model](./data-model/data-model.svg)

## Deployment

![Deployment](./deployment/deployment.svg)

## Project configuration

[Languages, framework, tests and settings](./project-configuration.md)

## Use-case realizations

| ID | Use case | Sequence |
| --- | --- | --- |
| UC-001 | [Create delegations](./use-cases/createDelegations/README.md) | [sequence](./use-cases/createDelegations/sequence.svg) |
| UC-002 | [Open a delegated account](./use-cases/openDelegatedAccount/README.md) | [sequence](./use-cases/openDelegatedAccount/sequence.svg) |
| UC-003 | [Edit session permissions](./use-cases/editSessionPermissions/README.md) | [sequence](./use-cases/editSessionPermissions/sequence.svg) |
| UC-004 | [Revoke delegations](./use-cases/revokeDelegations/README.md) | [sequence](./use-cases/revokeDelegations/sequence.svg) |
| UC-005 | [Review the activity of a delegation](./use-cases/reviewActivity/README.md) | [sequence](./use-cases/reviewActivity/sequence.svg) |
| UC-006 | [Edit the period of delegations](./use-cases/editDelegations/README.md) | [sequence](./use-cases/editDelegations/sequence.svg) |
| UC-007 | [Find people and delegations](./use-cases/findDelegations/README.md) | [sequence](./use-cases/findDelegations/sequence.svg) |
| UC-008 | [Open a delegation](./use-cases/openDelegation/README.md) | [sequence](./use-cases/openDelegation/sequence.svg) |
| UC-009 | [Find my delegated accounts](./use-cases/findAccounts/README.md) | [sequence](./use-cases/findAccounts/sequence.svg) |
| UC-010 | [Verify a delegated session](./use-cases/verifySession/README.md) | [sequence](./use-cases/verifySession/sequence.svg) |
| UC-011 | [Change the permissions of several delegations](./use-cases/changePermissions/README.md) | [sequence](./use-cases/changePermissions/sequence.svg) |
| UC-012 | [Notify the people of a delegation](./use-cases/notifyPeople/README.md) | [sequence](./use-cases/notifyPeople/sequence.svg) |
| UC-013 | [Send a test notification](./use-cases/testNotification/README.md) | [sequence](./use-cases/testNotification/sequence.svg) |
| UC-014 | [Set the limits of the site](./use-cases/setSiteLimits/README.md) | [sequence](./use-cases/setSiteLimits/sequence.svg) |
| UC-015 | [Configure the notifications](./use-cases/configureNotifications/README.md) | [sequence](./use-cases/configureNotifications/sequence.svg) |
| UC-016 | [Sync delegations with another system](./use-cases/syncDelegations/README.md) | [sequence](./use-cases/syncDelegations/sequence.svg) |
| UC-017 | [Export the data of a person](./use-cases/exportUserData/README.md) | [sequence](./use-cases/exportUserData/sequence.svg) |
| UC-018 | [Delete the data of a person](./use-cases/deleteUserData/README.md) | [sequence](./use-cases/deleteUserData/sequence.svg) |
| UC-019 | [Revoke the delegations of a deleted account](./use-cases/revokeDeletedAccount/README.md) | [sequence](./use-cases/revokeDeletedAccount/sequence.svg) |
| UC-020 | [Delete old ended delegations](./use-cases/purgeHistory/README.md) | [sequence](./use-cases/purgeHistory/sequence.svg) |
