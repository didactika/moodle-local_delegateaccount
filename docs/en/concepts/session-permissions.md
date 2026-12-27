---
title: Session permissions
summary: What the four permissions mean, how they combine and what they leave alone.
order: 21
---

A session opened through a delegation can be limited, or extended, without creating a role. For every capability of the site you choose one of four permissions.

## The four permissions

| Permission | In the session |
|---|---|
| **Not set** | Nothing changes: the account keeps what its roles give it. Every capability starts here |
| **Allow** | The capability is granted everywhere in the session, unless a role prohibits it |
| **Prevent** | The capability is taken from every role of the account, on the whole site and also in the courses and activities where a role is overridden |
| **Prohibit** | The capability is refused everywhere in the session, and nothing can grant it back |

## Site and delegation

The setting of a delegation wins over the setting of the site, and a delegation set to **Not set** follows the site. So the site can restrict every session, and one delegation can still be tighter or wider.

## What they do not touch

- They apply only to sessions opened through a delegation. No role is created or changed, and the owner of the account keeps every permission when logging in normally.
- A change reaches open sessions from their next page.
- Site administrator accounts have every capability whatever is set. This is one more reason to keep them protected.
- Some Moodle lists, such as **My courses**, the participants or the graders of a course, are built from the roles of the account and do not take these permissions into account. Whatever the session opens or does is always checked with these permissions.

> [!WARNING]
> **Allow** gives a capability to a session even when the account does not have it. Changing session permissions needs `local/delegateaccount:managepermissions`, which no role has by default, and only site administrators can allow a capability.

To set them, see [Restrict every delegated session](page:guides/administrators/restrict-delegated-sessions) and [Set the permissions of delegations](page:guides/administrators/set-delegation-permissions).
