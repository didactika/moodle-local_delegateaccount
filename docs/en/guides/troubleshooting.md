---
title: Troubleshooting
summary: What to check when something does not work as expected.
order: 70
---

| Symptom | Cause | Solution |
|---|---|---|
| A person does not appear under **Authorised users** | They do not hold `local/delegateaccount:use` in the system context, or their account is suspended | [Give them the permission](page:getting-started/give-permission), or restore the account |
| An account cannot be chosen as a target | It is suspended, the guest account, a protected site administrator or the authorised user, or they already have a current delegation to it | Edit the existing delegation, or choose another account |
| **Delegated accounts** is missing from the user menu | No active delegation, no permission, already logged in as someone else, or an upgrade of the plugin is pending | Check the delegation and its period, and finish the upgrade |
| The login page says that the delegated session has ended | The delegation was revoked or expired, the person lost the permission, or the account became unavailable | Log in with your own account and check the delegation |
| A manager cannot change delegations or settings | The session is a delegated one, and nothing can be managed from inside it | Log out and use your own account |
| The activity report is empty | Nothing was done through the delegation, no log store is enabled, or the events are anonymous and you cannot view them | Check the log stores and the period |
| The site does not load after the plugin files change | The upgrade is not finished | Run `php admin/cli/upgrade.php`. If a page still fails, turn off the failing hook with `$CFG->hooks_callback_overrides` in `config.php`, as [Moodle explains](https://moodledev.io/docs/apis/core/hooks#overriding-callbacks), and report it |
| Nobody receives notifications | The policy is **Never notify**, **Do not send a notification** was chosen, or the recipients disabled them in their preferences | Check the [notification settings](page:guides/administrators/set-up-notifications) |
