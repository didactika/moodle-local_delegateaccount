---
title: Troubleshooting
summary: What to check when something does not work as expected.
order: 37
---

| Problem | Possible cause |
|---|---|
| A person does not appear under **Authorised users** | They do not hold `local/delegateaccount:use` in the system context, or their account is suspended |
| An account cannot be chosen as a target | It is suspended, the guest account, a protected site administrator or the authorised user themselves, or that user already has an active or scheduled delegation to it. Edit that delegation instead |
| **Delegated accounts** is missing from the user menu | The person has no active delegation, does not hold the permission, or is already logged in as someone else. The menu also waits while an upgrade of the plugin is pending |
| The login page says that the delegated session has ended | The delegation was revoked or expired, the person lost the permission, or the account became unavailable while it was in use |
| The delegations and the settings cannot be changed, although the account is a manager | The session is a delegated one, and nothing can be managed from inside it. Log out and use your own account |
| The activity report is empty | Nothing was done through that delegation yet, no SQL log store is enabled, or the events are anonymous and you cannot view anonymous events |
| The site does not load after the files of the plugin are updated | Finish the upgrade from the server with `php admin/cli/upgrade.php`. If a page still fails, turn off the hook that fails with `$CFG->hooks_callback_overrides` in `config.php`, as [Moodle explains](https://moodledev.io/docs/apis/core/hooks#overriding-callbacks), and report it |
| Nobody receives notifications | The notification policy is **Never notify**, **Do not send a notification** was chosen, or the recipients disabled these notifications in their preferences |
