---
title: Manage the guided tours
summary: The two tours that show people with delegations how to open an account.
order: 44
---

The plugin imports two Moodle user tours when it is installed or upgraded. Each is shown only to people with an active delegation, once, until they finish or skip it.

| Tour | Where it appears | What it explains |
|---|---|---|
| Delegate account: using a delegated account | Dashboard and My courses | Where to find **Delegated accounts** in the user menu |
| Delegate account: my delegated accounts | **My delegated accounts** page | The cards of the accounts and how to open one |

![The first step of the tour: a box saying Delegated access available, next to the user menu](asset:en/tour-popup.png)

## Who and what you need

A site administrator.

## Steps

1. Go to **Site administration > Appearance > User tours**.
2. Find the tour **Delegate account: my delegated accounts** (1) or **Delegate account: using a delegated account** (2).
3. Use the icons of the row to edit, translate or disable it.

![The user tours list with the two tours of the plugin: my delegated accounts (1) and using a delegated account (2)](asset:en/guided-tours.png)

## Result

Your changes are kept: a tour that already exists is not overwritten on upgrade. To restore a deleted tour, select **Import tour** on the same page and choose its file in the `tours` folder of the plugin.
