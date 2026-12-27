---
title: Give people permission
summary: Create the role that lets people use delegations, and assign it.
order: 11
---

The plugin adds the capability `local/delegateaccount:use` (**Log in as a delegated account**). No role has it by default, so you give it through a role of your own. The people who hold it are the **authorised users**: the ones you can create delegations for.

## Who and what you need

A site administrator, with the plugin [installed](page:getting-started/installation).

## Create the role

1. Go to **Site administration > Users > Permissions > Define roles**.
2. Select **Add a new role**, then **Continue**.
3. Type a **Short name** (1), for example `delegateuser`.
4. Type a **Custom full name** (2), for example `Delegated account user`.
5. Under **Context types where this role may be assigned**, select **System** (3).

![The new role form with the short name (1), the custom full name (2) and the System context type (3)](asset:en/role-define.png)

6. In the capability **Filter** (1), type `delegateaccount:use`.
7. Select **Allow** (2) for **Log in as a delegated account**.
8. Select **Create this role** (3).

![The capability list filtered to delegateaccount:use with the filter (1), Allow (2) and Create this role (3)](asset:en/role-capability.png)

## Assign the role

1. Go to **Site administration > Users > Permissions > Assign system roles**.
2. Select the role you created.
3. In **Potential users** (1), select the people.
4. Select **Add** (2).

![The Assign system roles page with Potential users (1) and the Add button (2)](asset:en/role-assign.png)

## Result

The people appear in the **Authorised users** tab of the management page. Until a role grants the capability, that page shows how to do these steps, with links.

> [!WARNING]
> Do not grant `local/delegateaccount:use` to the **Authenticated user** role. Every user would then count as authorised.

Next, [create your first delegation](page:getting-started/first-delegation).
