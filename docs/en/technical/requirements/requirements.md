---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements catalogue

## Functional

| ID | Requirement | Priority | Origin | Confirmed by | Use cases |
| --- | --- | --- | --- | --- | --- |
| RF-001 | A manager can let one or many people open one or many accounts, with a start, an optional end and a choice about the notification. | Must | `classes/manager.php:519` | Product owner | UC-001 |
| RF-002 | A manager can revoke delegations, which stay as history. | Must | `classes/manager.php:641` | Product owner | UC-004 |
| RF-003 | An authorised user can open an account delegated to them from their user menu, and leave it. | Must | `pages/loginas.php:29`, `classes/hook/before_top_of_body.php:35` | Product owner | UC-002 |
| RF-004 | A delegated session ends by itself when its delegation no longer allows it. | Must | `classes/hook/after_config.php:39` | Product owner | UC-010 |
| RF-005 | An administrator can allow, prevent or prohibit capabilities in delegated sessions, for one delegation or for the whole site. | Should | `classes/session_capabilities.php:182` | Product owner | UC-003 |
| RF-006 | A manager can review what was done through a delegation, by words and by date. | Should | `classes/manager.php:1256` | Product owner | UC-005 |
| RF-007 | The people involved are told, each in their language, that an access was granted or revoked. | Could | `classes/notification_manager.php:63` | Product owner | UC-001, UC-004, UC-012 |
| RF-008 | A manager can list the authorised users with the accounts in use and the next change, and every delegation, by words and by one or several statuses. | Should | `classes/local/listing.php:65`, `classes/local/listing.php:170` | Product owner | UC-007 |
| RF-009 | A manager can see the details of a delegation, its last use and who created, changed or revoked it. | Should | `pages/delegation.php:34` | Product owner | UC-008 |
| RF-010 | A manager can change the period of one or many delegations at once. | Must | `classes/manager.php:800` | Product owner | UC-006 |
| RF-011 | An authorised user can see and search all the accounts they can open now. | Should | `classes/local/listing.php:263` | Product owner | UC-009 |
| RF-012 | Guided tours show an authorised user where the accounts are. | Could | `tours/use_delegated_accounts.json:2` | Product owner | UC-009 |
| RF-013 | An administrator can change or copy the session permissions of many delegations at once. | Should | `classes/session_capabilities.php:221` | Product owner | UC-011 |
| RF-014 | An administrator can bound how many delegations there are, how long they last and whether administrators can be delegated. | Must | `classes/manager.php:1494` | Product owner | UC-014 |
| RF-015 | An administrator can decide who is notified and write each message in each language. | Should | `classes/admin_setting_notificationtemplate.php:26` | Product owner | UC-015 |
| RF-016 | An administrator can send the messages to themselves as a test. | Could | `classes/notification_manager.php:129` | Product owner | UC-013 |
| RF-017 | Another system can manage delegations with web services, with the same rules as the pages. | Should | `db/services.php:167` | Product owner | UC-016 |
| RF-018 | The data of a person is exported with the privacy requests of Moodle. | Must | `classes/privacy/provider.php:169` | Product owner | UC-017 |
| RF-019 | The data of a person is deleted with the privacy requests of Moodle. | Must | `classes/privacy/provider.php:351` | Product owner | UC-018 |
| RF-020 | The delegations of a deleted account are revoked. | Must | `classes/manager.php:700` | Product owner | UC-019 |
| RF-021 | An administrator can have the ended delegations deleted after a number of days. | Could | `classes/manager.php:726` | Product owner | UC-020 |

## Non-functional

| ID | Quality attribute | Requirement | Measure | Priority |
| --- | --- | --- | --- | --- |
| RNF-001 | Security | Access is checked again on every request of a delegated session. | 1 check in each web request (`classes/hook/after_config.php:39`). | Must |
| RNF-002 | Security | Changing the session permissions needs a capability of its own, because it can give a session more than its account has. | `local/delegateaccount:managepermissions` with 0 roles by default (`db/access.php:92`). | Must |
| RNF-003 | Privacy | The plugin declares, exports and deletes the personal data that it keeps, and never exports the identifier of a session. | 3 of 3 tables declared (`classes/privacy/provider.php:44`). | Must |
| RNF-004 | Integrity | A bulk action changes every delegation or none. | 1 transaction in each of the 3 bulk actions (`classes/manager.php:519`). | Must |
| RNF-005 | Performance | The lists come in pages, and the counts of all the statuses are read together. | 1 to 100 rows in each page and 1 query for the counts (`classes/local/listing.php:220`). | Should |
| RNF-006 | Availability | The site works while the files of the plugin are newer than its tables, and a failure of the plugin does not stop a page. | 0 pages stopped by the hooks during an upgrade (`tests/environment_test.php:76`). | Must |
| RNF-007 | Accessibility | The pages of the plugin meet the accessibility checks of Moodle. | 4 scenarios without errors (`tests/behat/accessibility.feature:2`). | Should |
| RNF-008 | Compatibility | The plugin works on Moodle 4.5 to 5.2. | 4 versions of Moodle in `version.php:31`. | Must |
| RNF-009 | Localization | Every text of the interface is in English, Spanish, French, Italian and Portuguese. | 5 languages in `lang/`. | Should |

## Business rules

The rules are in the [domain model](../domain/README.md); each use case repeats those it applies.
