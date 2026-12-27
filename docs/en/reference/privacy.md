---
title: Privacy
summary: What the plugin stores, when it is deleted and what leaves the site.
order: 82
---

## Data stored

| Data | Why | Deleted |
|---|---|---|
| Authorised user, delegated account, period, notification choice | To decide access | When the data of the authorised user or the account is deleted |
| Who created, changed or revoked a delegation, and when | History | The person's identity is removed when their data is deleted |
| When the delegation was last used | Shown in the lists | With the delegation |
| Session permissions, and who last changed each one | To apply them | With the delegation, or on uninstall for those of the site. The identity of who changed them is removed when their data is deleted |
| Identifier of each open delegated session | To end it when the delegation is revoked | When the session ends |

The plugin implements the Privacy API: this data can be exported and deleted on request.

## Activity

The plugin keeps no activity of its own. The activity report reads the site log, so it follows your log retention settings.

## What leaves the site

Nothing is sent to any external service. Notifications are sent through Moodle messaging.

## Backup and removal

Delegations are site data and are not part of course backups. Uninstalling the plugin deletes them.
