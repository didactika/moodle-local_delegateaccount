---
title: Restrict every delegated session
summary: Set which capabilities all delegated sessions may use.
order: 40
---

## Who and what you need

A site administrator (`moodle/site:config` and `local/delegateaccount:managepermissions`). See [Session permissions](page:concepts/session-permissions).

## Steps

1. Go to **Site administration > Plugins > Local plugins > Delegated account settings**.
2. Select the **Session permissions** tab.
3. In the search box (1), type part of the name of a capability, for example `changeownpassword`.
4. Select **Prevent** or **Prohibit** (2) on the capability.
5. Save the changes in the bar at the foot of the window.

![The session permissions of the site with the search box (1) and Prohibit selected on Change own password (2)](asset:en/site-session-permissions.png)

## Result

Every delegated session follows the setting from its next page. A delegation can set its own permission on top of it. Normal logins are not affected.

The menus **All components** and **Permission** narrow the list, for example to the overridden capabilities or those with risks.
