---
title: How access is decided
summary: The two conditions that must hold, the life of a delegation and when a delegated session ends.
order: 20
---

Delegate account does not open accounts by itself. It decides whether Moodle's **Log in as** may be used for a given pair of users at a given moment.

## Two conditions

- **They hold the permission.** They have `local/delegateaccount:use` in the system context, or they are a site administrator.
- **A delegation exists.** A delegation from them to that account is active now.

## The life of a delegation

The status is calculated from the dates, not stored.

| Status | Meaning |
|---|---|
| Scheduled | The start date has not been reached |
| Active | The account can be opened now |
| Expired | The end date has passed |
| Revoked | Someone ended it. Revoked delegations are kept for the record, unless the site [deletes the old ones](page:reference/settings) |

To give access again after a delegation expires, [create it again](page:guides/managers/create-delegations) or [edit its period](page:guides/managers/edit-delegation-period). A new delegation keeps the session permissions of the one it replaces, and the old one stays in the history as expired.

## When a delegated session ends

Access is checked when the account is opened and again on every page while the session lasts. A revoked delegation ends its open sessions at once. A session also ends on its next page when:

- the delegation expires;
- the person loses the permission;
- the account is suspended;
- the account becomes a site administrator while administrators are protected.

The login page then says that the delegated session has ended. Nothing depends on cron.

Deleting an account revokes its delegations, whether it was the authorised user or the delegated account, and notifies nobody.

## Which courses the session enters

The delegated account decides it: the authorised user enters the courses that the account can enter, even if they are not enrolled in them.
