---
title: Events
summary: The events the plugin triggers, so other plugins and the log can follow every change.
order: 85
---

Every change triggers a Moodle event, written by the user who made the change.

| Event | Class | Type | When |
|---|---|---|---|
| Account delegation created | `\local_delegateaccount\event\delegation_created` | Create | A delegation is created. The related user is the authorised user, and `other['delegateduserid']` is the delegated account |
| Account delegation updated | `\local_delegateaccount\event\delegation_updated` | Update | The period or notification choice changes |
| Account delegation revoked | `\local_delegateaccount\event\delegation_revoked` | Delete | A delegation is revoked, also when an account is deleted |
| Session permissions changed | `\local_delegateaccount\event\session_permissions_updated` | Update | Permission overrides change for the site, one delegation or many |

The events of what a person does inside a delegated account are Moodle's ordinary ones. They also carry the real user, which the [activity report](page:guides/managers/review-activity) reads.
