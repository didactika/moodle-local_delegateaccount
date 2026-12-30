---
id: VIS
status: draft
origin: code
sourceOfTruth: code
---

# Vision

## Problem

Schools and companies need someone to work in the account of another person: to fix a profile, to cover for a colleague, to help a manager. With Moodle alone they share passwords, which nobody can trace, or give the **Log in as**, which opens every account at any time.

## Users

- Managers, who decide who may act as whom and for how long.
- Administrators, who set the limits, the notifications and what a delegated session may do.
- Teachers and other authorised users, who open the accounts delegated to them.
- Other systems, which manage delegations with web services.

## Goals

- An account is opened only by the people chosen for it, and only during its period.
- An access that is withdrawn ends at once, also for whoever is using it.
- What is done in the account is recorded with both names, and can be reviewed.
- A delegated session can do less than the account, and more only when an administrator says so.
- Nobody has to share a password.

## Out of scope

- Creating accounts or roles.
- Delegating one part of an account, such as a single course: the session opens the whole account, with fewer permissions if the site says so.
- Asking for an access: a manager gives it.
- Keeping a log of its own: the activity comes from the log of Moodle.
