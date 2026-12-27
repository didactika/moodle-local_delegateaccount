---
title: Web services
summary: The functions of the web service, the capability each one needs, its limits and examples.
order: 83
---

The plugin registers the **Delegated account management** service (`local_delegateaccount_management`). It is disabled by default, restricted to authorised users and allows no file upload or download. To enable it, see [Connect an integration](page:guides/developers/connect-an-integration).

## Functions for integrations

| Function | Capability | Parameters | Purpose |
|---|---|---|---|
| `local_delegateaccount_get_delegations` | `view` | `page`, `perpage`, `status`, `search` | Read a page of delegations |
| `local_delegateaccount_get_user_delegations` | `view` | `realuserid`, `page`, `perpage`, `status`, `search` | Read the history of one authorised user |
| `local_delegateaccount_get_real_users_for_delegated_accounts` | `view` | `delegateduserids`, `page`, `perpage` | Who is active on these accounts, with `outcome` `delegated` or `notdelegated` |
| `local_delegateaccount_create_delegation` | `create` | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `notificationmode` | Create one delegation |
| `local_delegateaccount_create_delegations` | `create` | `realuserids`, `delegateduserids`, `timestart`, `timeend`, `notificationmode` | Create every pair |
| `local_delegateaccount_update_delegations` | `update` | `delegationids`, `realuserid`, `timestart`, `timeend`, `notificationmode` | Change the period and notification choice |
| `local_delegateaccount_revoke_delegations` | `revoke` | `delegationids`, `confirm` | Revoke. `confirm` must be `1` |
| `local_delegateaccount_get_delegation_activity` | `viewactivity` | `delegationid`, `page`, `perpage`, `timefrom`, `timeuntil`, `component`, `action` | Read the log of one delegation period |
| `local_delegateaccount_get_session_permissions` | `view` (`moodle/site:config` for the site) | `delegationid` (0 for the site) | Read the permission overrides |
| `local_delegateaccount_save_session_permissions` | `managepermissions` (and `moodle/site:config` for the site) | `delegationid`, `changes`, `confirmweaken` | Change overrides; `permission` 0 removes one |
| `local_delegateaccount_update_session_permissions` | `managepermissions` | `selection`, `changes` or `copyfrom`, `replace`, `confirmweaken` | Change or copy the overrides of many delegations |

Capabilities are written without the prefix `local/delegateaccount:`.

## Functions of the pages

The pages also call `local_delegateaccount_get_user_list`, `local_delegateaccount_get_delegation_list`, `local_delegateaccount_get_delegation_ids`, `local_delegateaccount_get_activity_list`, `local_delegateaccount_get_my_accounts`, `local_delegateaccount_get_delegated_account_options` and `local_delegateaccount_get_authorised_user_options`. They return what the screens draw and may change with them. Integrations should use the functions above.

## Rules and limits

- Pages start at 0 and hold 1 to 100 records.
- `status` accepts `scheduled`, `active`, `expired` or `revoked`.
- Creating is idempotent: a current pair returns `unchanged` and an expired one can be created again. An account that cannot be delegated makes the whole call fail.
- The site limits **Maximum records per bulk action** and **Maximum delegated accounts per user** are checked before anything is created.
- An override accepts `1` (Allow), `-1` (Prevent) or `-1000` (Prohibit). Only site administrators can use Allow.
- Lifting a restriction of the site needs `confirmweaken=1`.
- Calls from a delegated session fail.
- Activity results stay within the period of the delegation.

## Notification choice

`notificationmode` accepts `always`, `never` or `site` (default). The stored value is `always` or `never`, and the **Notification policy** of the site has the last word: with **Always notify** everything is sent and with **Never notify** nothing is. With the policy that lets the creator choose, `site` means notify.

## Examples

The identifiers are invented. Replace `https://moodle.example`, and keep the token in a secret store.

```text
POST https://moodle.example/webservice/rest/server.php
wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_create_delegations
&realuserids[0]=120&realuserids[1]=121
&delegateduserids[0]=450&delegateduserids[1]=451
&timestart=1787356800&timeend=1787961600&notificationmode=never
```

```text
POST https://moodle.example/webservice/rest/server.php
wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_revoke_delegations
&delegationids[0]=81&delegationids[1]=82&confirm=1
```
