---
title: Settings
summary: "Every setting of the plugin: delegation limits, user menu, notifications and messages."
order: 80
---

**Site administration > Plugins > Local plugins > Delegated account settings** has four tabs: **Delegations**, **Notifications**, **Messages** and **Session permissions**. All settings belong to `local_delegateaccount`. The plugin has no scheduled tasks.

## Delegations

| Setting | Name | Default | Description |
|---|---|---|---|
| Maximum delegated accounts per user | `maxdelegationsperuser` | 10 | Current or scheduled delegations one authorised user can have. `0` means no limit |
| Allow delegations with no end date | `allowopenended` | On | When off, every delegation needs an end date |
| Maximum delegation duration | `maximumdurationdays` | 0 | Longest duration in days. Shown and applied only when open-ended delegations are off. `0` means no limit |
| Protect site administrator accounts | `protectprivilegedtargets` | On | Administrators cannot be delegated, and a delegation stops working if its account becomes one |
| Maximum records per bulk action | `maxbulkoperations` | 100 | Delegations one bulk action can create, edit or revoke. `0` means no limit |
| Delegated accounts shown in the user menu | `usermenulimit` | 10 | Accounts listed before **View all delegated accounts**. `0` lists all |

## Notifications

| Setting | Name | Default | Description |
|---|---|---|---|
| Notification policy | `notificationpolicy` | Allow the person creating the delegation to choose | Or **Always notify**, or **Never notify**, which sends nothing and hides the other notification and message settings |
| Notification recipients | `notificationrecipients` | Both users | The authorised user, the delegated account, or both |
| Notify when a delegation is revoked | `notifyonrevocation` | On | Also notify when access is revoked |
| Send a test notification | `testnotification` | - | A link to the test page |

## Messages

| Setting | Name | Default | Description |
|---|---|---|---|
| Message | `messagevariant` | - | Chooses which of the four messages the page shows. Not saved |
| Language | `messagelanguage` | - | Chooses the language of the message shown. Not saved |
| Placeholders | `messageplaceholders` | - | List of the placeholders, shown on the page |
| Subject | `notificationsubject_<action>_<audience>_<language>` | Empty | Plain text. Empty uses the built-in subject |
| Message text | `notificationtemplate_<action>_<audience>_<language>` | Empty | HTML. Empty uses the built-in message |

`<action>` is `granted` or `revoked`, and `<audience>` is `authorised` or `target`, for every installed language. The placeholders are `{$a->recipient}`, `{$a->authoriseduser}`, `{$a->delegateduser}`, `{$a->actor}`, `{$a->timestart}`, `{$a->timeend}`, `{$a->sitefullname}`, `{$a->siteurl}` and `{$a->accountsurl}`.

## Session permissions

The capabilities of every delegated session. See [Restrict every delegated session](page:guides/administrators/restrict-delegated-sessions).
