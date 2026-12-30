---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisions and discarded ideas

## Decisions

| ID | Decision | Why | Code |
| --- | --- | --- | --- |
| DEC-001 | The plugin uses the **Log in as** of Moodle. | Moodle records every action with both names, and there is no second way in to protect. | `classes/manager.php:370` |
| DEC-002 | Access is checked on every request instead of with a task. | A session ends when its delegation does, although cron is not running. | `classes/hook/after_config.php:39` |
| DEC-003 | The session permissions are applied to the data of the session and create no role. | They change while the session is open and leave nothing behind. | `classes/session_capabilities.php:357` |
| DEC-004 | The identifiers of the open sessions have a table. | A revocation ends them at once, without waiting for their next request. | `classes/manager.php:415` |
| DEC-005 | The status of a delegation is not stored. | It comes from its dates, so it is never out of date. | `classes/manager.php:853` |
| DEC-006 | A revoked delegation is kept. | It has to be possible to know who had access to an account and when. | `classes/manager.php:641` |
| DEC-007 | The last use is kept with the delegation. | It does not depend on how long Moodle keeps its log. | `classes/manager.php:394` |
| DEC-008 | The screens are React components that call the web services. | Moodle 5.3 draws its own screens this way, and the other line keeps its scripts. | `classes/output/component.php:32` |

## Discarded

| Idea | Why it was discarded |
| --- | --- |
| Creating a role for each set of session permissions. | The site would fill up with roles, and one left behind would give permissions outside the session. |
| Reading the last use from the log of Moodle. | It is lost when the log is cleaned. |
| A setting that lets the person enter the courses of the account. | Without those courses the account is of no use, so it is always so. |
