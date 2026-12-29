---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Domain model

## Purpose

The **Log in as** of Moodle lets a person open any account they can see, for as long as they like. Delegate account narrows it to chosen pairs of people, each with a period, and records who created, changed and revoked each one. This model names the concepts behind that. The words are in the [glossary](./glossary.md).

## Hierarchy of entities

The vertical position of an entity expresses its importance to the project objective. It is not UML inheritance or composition.

| Level | Meaning | Entities | Why they are here |
| --- | --- | --- | --- |
| 1 | Core: the project cannot exist without them | Delegation | The plugin exists to decide whether a person may open an account now. |
| 2 | Structural: depend directly on the core | AuthorisedUser, DelegatedAccount, SessionPermission | A delegation joins two accounts and may change what the session can do. |
| 3 | Detail: qualify or specialize level 2 | DelegatedSession, Notification | They happen because of a delegation. |
| 4 | Support: catalogues, audit, configuration | SiteLimits, ActivityRecord | They bound the delegations and show how they are used. |

## Diagrams

![Domain model](./domain-model.svg)

![Simplified domain model](./domain-model-simple.svg)

## Entity dictionary

| Entity | Level | Definition | Key attributes | Omitted attributes and why |
| --- | --- | --- | --- | --- |
| Delegation | 1 | The permission of one authorised user to open one account, for a period. | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `timerevoked`, `notificationmode`, `timelastused` | Who created, changed and revoked it: they are in the [data model](../design/data-model/data-model.svg). |
| AuthorisedUser | 2 | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. | user of Moodle, capability | It has no table: it is a user of Moodle. |
| DelegatedAccount | 2 | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. | user of Moodle | It has no table: it is a user of Moodle. |
| SessionPermission | 2 | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. | `delegationid`, `capability`, `permission` | Who changed it last and when. |
| DelegatedSession | 3 | A session opened through a delegation. | `delegationid`, `sid`, `timecreated` | None |
| Notification | 3 | The message that tells the authorised user or the delegated account that an access was granted or revoked. | action, recipient, language | The plugin does not store it: Moodle does. |
| SiteLimits | 4 | The settings that bound the delegations of the site. | `maxdelegationsperuser`, `allowopenended`, `maximumdurationdays`, `maxbulkoperations`, `protectprivilegedtargets`, `usermenulimit`, `historyretentiondays` | They are settings of Moodle, without a table. |
| ActivityRecord | 4 | An event of the log of Moodle made by the authorised user in the delegated account. | event, component, action, date | It has no table: it is a row of the log of Moodle. |

## Business rules

| ID | Rule | Entities | Source |
| --- | --- | --- | --- |
| RN-001 | A delegation is active when it is not revoked, its start has been reached and its end has not. | Delegation | `classes/manager.php:853` |
| RN-002 | A pair of people has at most one current delegation; the others stay as history. | Delegation | `db/install.xml:32` |
| RN-003 | Access is checked every time it is asked for: the person is active and has the permission, the delegation is active and the account is available. | Delegation, AuthorisedUser, DelegatedAccount | `classes/manager.php:328` |
| RN-004 | The account of a site administrator cannot be delegated or opened while the site protects them. | DelegatedAccount, SiteLimits | `classes/manager.php:507` |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. | Delegation, SiteLimits | `classes/manager.php:1494`, `classes/manager.php:1543` |
| RN-006 | A delegated session that is no longer allowed ends on its next request. | DelegatedSession | `classes/manager.php:472` |
| RN-007 | The session permissions apply to the open sessions from their next page, on every request. | SessionPermission, DelegatedSession | `classes/session_capabilities.php:357` |
| RN-010 | A revoked delegation stays as history and is never used again; the same pair can be delegated again. | Delegation | `classes/manager.php:641` |
| RN-011 | Revoking ends at once the sessions that are open through the delegation. | DelegatedSession | `classes/manager.php:438` |
| RN-012 | The activity of a delegation goes from its start to the end or the revocation, whichever comes first. | ActivityRecord, Delegation | `classes/manager.php:1220`, `classes/manager.php:883` |
| RN-013 | The activity is searched by words, each in the component, the action or the name of the event, and by days in the time zone of whoever looks. | ActivityRecord | `classes/manager.php:1256`, `classes/external/get_activity_list.php:117` |
| RN-014 | A delegation that expired can be created again: the new one takes its session permissions and the old one stays as history. | Delegation, SessionPermission | `classes/manager.php:1174` |
| RN-015 | Nothing is managed from inside a delegated session. | DelegatedSession | `classes/permission.php:99` |
| RN-016 | Making a delegation less restricted than the site needs a second confirmation. | SessionPermission | `classes/external/list_service.php:211` |
| RN-017 | Deleting an account revokes its delegations and notifies nobody. | Delegation | `classes/observer.php:43` |
| RN-018 | Only a site administrator sets a session permission to **Allow**. | SessionPermission | `classes/external/list_service.php:188` |
| RN-019 | The permission of a delegation wins over the one of the site for the same capability. | SessionPermission, Delegation | `classes/session_capabilities.php:96` |
| RN-020 | The period of an expired delegation can be changed while nothing has replaced it; that of a revoked one cannot. | Delegation | `classes/manager.php:800` |
| RN-021 | The policy of the site decides before the choice of a delegation, and a revocation is notified only when the site says so. | Notification, Delegation | `classes/manager.php:1400`, `classes/notification_manager.php:250` |
| RN-022 | A period ends after it starts. It has no end only where the site allows it, and the maximum duration applies where it does not. | Delegation, SiteLimits | `classes/manager.php:1323` |
| RN-023 | `local/delegateaccount:manage` gives every management action except those that a role denies to the person, and never the session permissions. | AuthorisedUser, SessionPermission | `classes/permission.php:60` |
| RN-024 | The data of a person is in the export of that person only, and deleting it removes their delegations and their name from the others. | Delegation, SessionPermission | `classes/privacy/provider.php:351` |
| RN-025 | Nobody is delegated their own account. | Delegation, AuthorisedUser | `classes/manager.php:519` |
| RN-026 | During a delegated session, the person enters the courses that the account can enter, although they could not with their own. | DelegatedSession, AuthorisedUser | `classes/session_capabilities.php:396` |
| RN-027 | The last use of a delegation is recorded at most once a minute, and a script of a page does not count. | Delegation, DelegatedSession | `classes/manager.php:394`, `classes/hook/after_config.php:39` |
| RN-028 | A delegation that expired or was revoked longer ago than the days the site keeps it is deleted, with its session permissions; 0 keeps it forever. A current or scheduled one is never deleted. | Delegation, SiteLimits | `classes/manager.php:726` |

## Life cycles

![Life cycle of a delegation](./entity-states/entity-states.svg)
