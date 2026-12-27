---
title: Permissions
summary: Every capability of the plugin, who has it by default and what it allows.
order: 81
---

All capabilities apply in the system context.

| Capability | Default roles | Allows |
|---|---|---|
| `local/delegateaccount:use` | None | Open the accounts delegated to you |
| `local/delegateaccount:view` | Manager | View delegations and the management pages |
| `local/delegateaccount:create` | Manager | Create delegations |
| `local/delegateaccount:update` | Manager | Change the period and notification choice of delegations |
| `local/delegateaccount:revoke` | Manager | Revoke delegations |
| `local/delegateaccount:viewactivity` | Manager | Open the activity report |
| `local/delegateaccount:manage` | Manager | Everything above except `use`. Setting a specific capability to Prevent or Prohibit still refuses that action |
| `local/delegateaccount:managepermissions` | None | Change the session permissions of delegations, and of the site with `moodle/site:config` |

Site administrators have every capability. Nothing can be managed from inside a delegated session.

> [!WARNING]
> Whoever can create delegations decides who may log in as whom. Give `create` and `manage` only to people you would trust with Moodle's **Log in as**.
