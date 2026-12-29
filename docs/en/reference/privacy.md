---
title: Privacy
summary: What the plugin stores, when it is deleted and what leaves the site.
order: 82
---

## Data stored

| Data | Why | Deleted |
|---|---|---|
| Authorised user, delegated account, period, notification choice | To decide access | When the data of the authorised user or the account is deleted, or when the retention of ended delegations passes |
| Who created, changed or revoked a delegation, and when | History | The person's identity is removed when their data is deleted |
| When the delegation was last used | Shown in the lists | With the delegation |
| When a notification of the delegation was last sent | Record of the last notification | With the delegation |
| Session permissions, and who last changed each one | To apply them | With the delegation, or on uninstall for those of the site. The identity of who changed them is removed when their data is deleted |
| Identifier of each open delegated session | To end it when the delegation is revoked | When the session ends |

With the setting [**Days to keep ended delegations**](page:reference/settings), a delegation that expired or was revoked is deleted after that time, with all the data of this table. By default they are kept forever.

The plugin implements the Privacy API: this data can be exported and deleted on request. The export of a person holds:

- the delegations they are part of, or that they created, changed or revoked, each with its number;
- the session permissions of the delegations they are part of, without saying who set them, and the ones they changed;
- when the open sessions of the delegations they are part of were recorded, never the identifiers of those sessions.

## Activity

The plugin keeps no activity of its own. The activity report reads the site log, so it follows your log retention settings.

## What leaves the site

Nothing is sent to any external service. Notifications are sent through Moodle messaging.

## Backup and removal

Delegations are site data and are not part of course backups. Uninstalling the plugin deletes them.
