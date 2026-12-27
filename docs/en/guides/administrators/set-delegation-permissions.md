---
title: Set the permissions of delegations
summary: Allow, prevent or prohibit capabilities for one or several delegations.
order: 41
---

## Who and what you need

Someone with `local/delegateaccount:managepermissions`, which no role has by default, and `local/delegateaccount:view`. Site administrators have both. Only a site administrator can choose **Allow**.

## One delegation

1. Open the delegation and select the **Session permissions** tab (1).
2. Search for the capability (2).
3. Select the permission, for example **Prohibit** (3).
4. Save the changes in the bar at the foot of the window.

![A delegation with the Session permissions tab (1), the search box (2) and Prohibit on Edit own user profile (3)](asset:en/delegation-permissions.png)

**Copy from another delegation** loads the permissions of another delegation, to review before saving.

If a change makes a delegation less restricted than the site, the page asks you to confirm that you lift the restriction.

## Several delegations

1. Select the rows of the delegations and choose **Session permissions** in the bar.
2. Search for a capability (1) and select **Add**.
3. Choose the permission, or **Remove the override** (2).
4. Select the **Apply to** button (3).

![The dialog for 2 delegations with the capability search (1), Prohibit (2) and Apply to 2 delegations (3)](asset:en/bulk-permissions.png)

**Copy from a delegation** adds the permissions of one delegation to the others, or replaces theirs.

## Result

The sessions opened through those delegations follow the new permissions from their next page.
