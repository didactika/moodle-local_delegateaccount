---
title: Security model
summary: What the plugin never does, what protects the site and who to trust with it.
order: 22
---

## What the plugin never does

- It never stores passwords and never creates accounts.
- It never opens an account by itself: it only decides whether Moodle's **Log in as** may be used.
- It never lets a delegated session open another delegated account: the person logs out first.
- It never lets a delegated session manage delegations or session permissions.

## What protects the site

- **Administrators are protected.** While **Protect site administrator accounts** is on, administrators cannot be delegated, and a delegation stops working if its account becomes an administrator.
- **Everything is recorded.** Events are in the site log under both names, and each delegation keeps who created, changed and revoked it.
- **Limits you set.** Delegations per person, maximum duration, end date required or not, and records per bulk action.
- **Access is re-checked.** The permission and the delegation are checked on every page, so revoking is immediate.

## Who to trust

> [!CAUTION]
> Whoever can create delegations decides who may log in as whom. Give `local/delegateaccount:create` and `local/delegateaccount:manage` only to people you would trust with Moodle's **Log in as**.

> [!CAUTION]
> With **Protect site administrator accounts** turned off, an authorised user with a delegation to an administrator can log in as that administrator and take full control of the site.

[Session permissions](page:concepts/session-permissions) narrow what a session may do, and [Permissions](page:reference/permissions) lists who may manage each part.
