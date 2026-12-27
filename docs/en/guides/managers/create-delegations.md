---
title: Create delegations
summary: Choose who may open which accounts, and when, for several people and accounts at once.
order: 30
---

## Who and what you need

A manager, or someone with `local/delegateaccount:create`, and at least one [authorised user](page:getting-started/give-permission).

## Steps

1. Go to **Site administration > Users > Accounts > Delegated accounts**.
2. Select **Create delegations** (2), or the add icon (3) on the row of one authorised user (1).

![The management page: Authorised users tab (1), Create delegations (2) and the add icon on a row (3)](asset:en/manage-accounts.png)

3. Choose the **Authorised users** (1) and the **Delegated accounts** (2).
4. Set **Access starts** (3).
5. Optionally, select **Enable** under **Access ends** (4) and set the date.
6. When the site allows it, choose under **Notify affected users** (5) whether to notify.
7. Select **Save changes** (6).

![The Create delegations dialog with users (1), accounts (2), start (3), end (4), notification (5) and Save changes (6)](asset:en/create-delegation.png)

## Result

A delegation exists for each pair of authorised user and account. A pair that already has a current delegation is left as it is, so repeating the action is safe.

The account picker offers active accounts only. It leaves out the authorised user, accounts they already have a current delegation for, the guest account and protected site administrators. An expired delegation can be created again: a new record replaces it and keeps its session permissions.

Site limits, such as the maximum of delegations per person, apply. See [Set delegation limits](page:guides/administrators/set-delegation-limits).
