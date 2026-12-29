---
title: Set delegation limits
summary: Limit how many delegations people have, how long they last and who can be delegated.
order: 42
---

## Who and what you need

A site administrator.

## Steps

1. Go to **Site administration > Plugins > Local plugins > Delegated account settings**.
2. Stay on the **Delegations** tab.
3. Set **Maximum delegated accounts per user** (1). `0` means no limit.
4. Clear **Allow delegations with no end date** (2) to require an end date. The setting **Maximum delegation duration** then appears.
5. Keep **Protect site administrator accounts** (3) selected.
6. To delete ended delegations after a time, set **Days to keep ended delegations**. `0` keeps them forever. Read what deleting them means in the [settings reference](page:reference/settings) first.
7. Select **Save changes**.

![The limits of the plugin: maximum accounts per user (1), no end date (2) and protect administrators (3)](asset:en/settings-limits.png)

## Result

The limits apply to the delegations you create or edit from then on. Protection of administrators is also checked each time a delegation is used. Every setting is in the [settings reference](page:reference/settings).
