# Changelog

All notable changes to this plugin are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.4.0-m503] - 2026-12-29

### Added

- The setting **Days to keep ended delegations** deletes every day the delegations that expired or were revoked longer ago than it says, with their session permissions. It keeps them forever unless changed, and never deletes current or scheduled delegations.
- Subjects and messages accept three more placeholders: the first name of the recipient, and the name and the address of the support contact.

### Changed

- The Spanish name of the plugin is **Cuentas delegadas**, the same as the name of its pages.
- The upgrade adds an index to the delegations by when they were revoked and when they end.
- The Spanish texts use the same words as Moodle for the permissions and for **Log in as**: No ajustado, Prevenir and Entrar como.
- Notification emails are sent by the support contact of the site, as Moodle's own forgotten-password email is, with the name and address of that contact as the signature. Without a support contact they come from the no-reply address under the name of the site, as before.
- The built-in messages are shorter and greet the person by first name.

## [1.3.9-m503] - 2026-12-28

### Added

- Tests of every upgrade step, of the filters of the lists and of the accessibility of the pages.

### Fixed

- The description of **Maximum records per bulk action** says that the limit also applies to editing delegations, not only to creating and revoking them.
- The usual periods of the date filter, such as **Today**, are counted from the current day in the time zone of the person in Moodle, not in the one of the browser: with different days in both, they listed nothing.
- The labels of the risks of a permission read on their yellow tint: their contrast reaches the 4.5:1 that WCAG 2 AA asks for.

## [1.3.8-m503] - 2026-12-27

### Fixed

- The privacy registry lists the open delegated sessions, the time of each notification and the use of messaging.
- A data export says when the open delegated sessions were remembered, without their identifiers, and when each delegation was notified.
- A data export includes the session permissions of the delegations the person is part of, matched to each one by its number.

## [1.3.7-m503] - 2026-12-17

### Added

- The delegations can be sorted by when they were last used.
- In the list of authorised users, the number beside the accounts in use opens the delegations of the person.

### Changed

- When an account was last used is kept with its delegation, so it no longer depends on the logs of the site or on how long they are kept. The upgrade takes it from the standard log. A page that stays open without being used does not count as a use.
- The checkbox and the first column of the lists stay in view while the other columns scroll sideways, also on tablets and small laptops.
- Each picture of the accounts in use shows the name of its own account, instead of the names of all of them, and rises over the others under the pointer.
- The page of a person opens with their active delegations, or with all of them when none is active. The **Status** menu shows the rest.
- The buttons of a row that cannot be used, such as the ones to edit or revoke a delegation that is already revoked, are shown disabled, in grey, instead of disappearing.
- In the details of a delegation, the name of the authorised user opens their profile, as the name of the delegated account does.
- The names of the buttons, the pictures and the cut texts are shown in the tooltip of the theme, at once, instead of in the grey box of the browser. A text that is read whole has no tooltip, and neither have the accounts of the user menu.
- The four arrows of the pager are separate rounded squares, and the menu of the rows per page is as small as they are, as in the other plugins of Didactika.
- The screens, the dialogs and the settings of the plugin use the components of the Didactika design system: search, filter menus, tables, pager, tabs, permission choices, empty and error states and the bar of the selected rows. Every colour comes from the theme of the site, and every screen works from 360 pixels.
- Revoking delegations and lifting restrictions are confirmed in the same dialog, which says what happens and shows the error if the action fails.
- The React components follow the structure of Moodle: one component for each file, the requests in `repository.ts`, the language strings read with `core/stringUtils` and tests with Jest.
- The texts follow the writing guide of the Didactika design system in English, Spanish, French, Italian and Portuguese, with the words and the form of address of Moodle's own language packs. The notifications in Italian address the person as Moodle does.
- The documentation describes the current screens, with new screenshots: the messages of each recipient, the session permissions of the site and of each delegation, and what cannot be done from a delegated session.
- The **Message** and **Language** menus of the Messages tab only choose which subject and message the page shows. They were saved as settings of the site although nothing read them, and Moodle asked for their value on upgrade; now nothing is saved, and the upgrade deletes the values saved before.
- Moodle no longer lists the empty subjects and messages of every action, recipient and language as new settings on upgrade or when a language is installed. Empty still uses the built-in text.

### Removed

- Language strings that nothing used.
- The setting **Let authorised users enter the courses of the account** (`realusercourseaccess`). An authorised user always enters the courses the delegated account can enter while the delegated session lasts, also on sites that had turned the setting off.

### Fixed

- People are sorted by their name as the site shows it, in the lists, the user menu and the menus of the forms. They were sorted by last name under names that start with the first name, so the order looked wrong.
- The guided tours can always be ended: the last step of the tour of My delegated accounts had no button. That tour also shows its steps about the cards again.
- Closing the dialog that creates or edits delegations before it finishes loading no longer leaves errors in the browser console, and a double click opens only one dialog.
- A page no longer stops with an error in a delegated session with session permissions when another plugin checks permissions at the start of the page and developer debugging is on.
- An end date before 1970 is rejected like any other that is earlier than the start date.
- The pages of the site load while the files of the plugin are newer than its tables: the user menu waits for the upgrade to finish, and the controls of delegated sessions go on as soon as the plugin is installed.
- The session permissions of a single delegation are announced in the singular.
- The **Date** menu of the delegated activity shows the period that was chosen. In a delegation shorter than the period, such as one that started today, it said **Today** whatever the choice.
- The chosen permission of a row no longer shows over the name of its component while the list of capabilities scrolls, nor a picture under the pointer over the header of its table.
- The icons that are wider than they are tall, such as the group of people of an empty list, are centred in their box.
- The tabs and lists, the session permissions, My delegated accounts and the buttons of the plugin show their skeleton from the moment the page opens until they are drawn, instead of an empty space. The session permissions are asked for at once instead of after the texts of the screen.

## [1.3.6-m503] - 2026-12-10

### Changed

- The notification of a granted or revoked delegation identifies the site: it comes from the no-reply address under the full name of the site, and its built-in subject starts with that name, for example "Example University: Delegated account access granted".
- The built-in message is written in a more formal tone and laid out like the notifications Moodle sends: it links to My delegated accounts (or to the site, for the delegated account), and ends with a link to the notification preferences.
- The subject and message of each action can be set apart for the authorised user and for the delegated account, in each language. Two menus on the Messages tab choose the one to edit, so the page no longer lists every field at once. Subjects and messages saved before are copied to both recipients on upgrade.
- Subjects accept the placeholders of the messages, and both accept the new `{$a->recipient}`, `{$a->siteurl}` and `{$a->accountsurl}`.
- The test notification is sent from a button on the Notifications tab, and its page keeps the administration navigation and breadcrumbs, with a Cancel button that goes back to the settings.
- The buttons of the settings and forms of the plugin no longer touch the line of the last section above them.

## [1.3.5-m503] - 2026-12-10

### Security

- Nothing can be managed from inside a delegated session: no delegation can be viewed, created, changed or revoked and no session permission can be changed, even when the delegated account could do it. Otherwise the authorised user could give themselves other accounts or lift the restrictions of their own session.
- **Prevent** now also takes a capability away in the courses and activities where a role of the account is overridden, not only at site level.
- The overrides of a delegated session stay for the rest of a request in which the account gets or loses a role or a permission changes, for example when it enrols itself in a course. Moodle reloaded the access data without them until the next page.
- Uninstalling the plugin ends every delegated session that is open, so none goes on as a plain "Log in as" session without restrictions.

### Added

- Lifting a restriction of the site for a delegation (setting Prevent or Allow where the site prohibits, or Allow where it prevents), by saving, changing several delegations at once or copying, asks for a second confirmation in a dialog with a box to tick. The web services `local_delegateaccount_save_session_permissions` and `local_delegateaccount_update_session_permissions` refuse it with `error_weakensite` unless `confirmweaken` is set.
- The permission editor explains that some Moodle lists (My courses, participants, graders) are built from the roles of the account and do not see the session permissions, while everything the session opens or does is checked with them. Tests cover these course flows.

### Changed

- A delegation that has expired can be created again: the new delegation replaces it, keeps its session permissions, and the old one stays in the history as expired. Expired accounts are offered again when choosing the accounts of a delegation.
- Deleting an account revokes its delegations, as authorised user and as delegated account, without notifying anyone. The upgrade revokes the ones of accounts already deleted. Delegations to suspended or deleted accounts no longer count towards the limit of delegations of each authorised user.
- Email addresses are shown, searched and sorted by only when the identity fields of the site (`showuseridentity` and `moodle/site:viewuseridentity`) let the person see them.
- The sessions open through each delegation are kept in a table (`local_delegateaccount_sess`) instead of a cache that a purge of the caches emptied, so revoking a delegation ends them at once on every server. Sessions that have ended are forgotten.

### Performance

- The check that runs on every request of a delegated session reads the delegation and both people in one query, and the access data of the authorised user is read once per request.
- Choosing the accounts or the authorised users of a delegation filters them in the database instead of checking each person.
- "All" in a list returns at most 1,000 rows per page, so an activity report with a very long history no longer loads every event at once.

## [1.3.4-m503] - 2026-12-10

### Fixed

- An authorised user who is not a site administrator enters the courses of the delegated account instead of seeing "Sorry, but you can not enter this course as ...". Moodle lets the person behind a "Log in as" session into a course only when that person is enrolled in it, can view it or is a site administrator, so the account worked for administrators alone. While a delegated session lasts, the authorised user is now given `moodle/course:view` in the access data of the request only; the account still decides which courses the session enters, nothing is stored and outside the session the authorised user keeps their own permissions.

### Added

- The setting **Let authorised users enter the courses of the account** (`realusercourseaccess`, on by default) turns that access off, for sites that want an authorised user to enter only the courses they could enter themselves.

## [1.3.3-m503] - 2026-12-09

### Added

- `manager::get_real_users_for_delegated_accounts()` resolves one or more target accounts to the active, authorised real users who currently hold delegation access to them.
- New paginated read web-service function `local_delegateaccount_get_real_users_for_delegated_accounts` (requires `local/delegateaccount:view`), resolving one or more target accounts and reporting `isdelegated` and `outcome` (`delegated` or `notdelegated`) alongside their active authorised real users through the **Delegated account management** external service.

## [1.3.2-m503] - 2026-12-09

### Fixed

- A site with the plugin's files but not the plugin installed no longer stops with the notice that the capability local/delegateaccount:use was not found: the user menu and the administration page leave out the plugin until its capabilities exist.
- The notifications of a delegation are sent when only the authorised user or only the delegated account receives them: the plugin loaded only the recipients and stopped without a word because the message also names the other person.
- A notification is sent when the person who granted or revoked the access is unknown, for example a script or a deleted account: that person only fills {$a->actor} of a custom message, which is left empty.

## [1.3.1-m503] - 2026-11-25

### Changed

- The forms of the plugin (the dialogs that create and edit delegations, the test of the notification and the settings page) are drawn as the Didactika design system draws its controls: fields, selects, checkboxes, radios and the autocomplete with its tags and menu, all as overrides of Bootstrap and Moodle classes inside the plugin.

## [1.3.0-m503] - 2026-11-23

### Changed

- The list of authorised users shows the accounts each person is using now and the next change of their delegations (the end of one in use or the start of one scheduled, and how long is left), and sorts by both.
- The lists are narrowed by a Status menu beside the search, where several statuses can be chosen with the count of each, and a button at the end of the row clears every filter; the session permissions are narrowed by a Permission menu, and on a narrow screen the menus are grouped in one, Filters.
- The tabs of the pages and of the settings look like the secondary navigation of Moodle: the open one in the primary colour with a line under it, and no frame when a tab is clicked, pressed or reached with the keyboard.
- Every piece of the screens is a class of Bootstrap or of Moodle, restyled inside the plugin, so a theme restyles it with Bootstrap.
- The pages of a delegation no longer repeat the breadcrumb with a link back to the page above.
- The menu of the components of the permission editor lists them in alphabetical order and opens with a search field that keeps the components holding every word typed, whatever their case and accents.
- A search field empties with a small button of its own, which shows the pointer and a soft tint under it, instead of the cross the browser draws.
- The mark of a session opened through a delegation lives in the user of the session, as the login-as data of Moodle does, instead of the session itself; the sessions that are open when the plugin is updated end, and their people open their accounts again.
- The count of each status of a list is read in one query, and the guided tours are updated with two queries for all of them, so a list costs the same whatever the number of statuses.
- The open tab of a row of tabs is brought to the middle of the row by the plugin's own script instead of a script written in the page, and the icons that scripts add come through the templates of Moodle.

### Fixed

- The button that clears a search field no longer moves when the pointer is over it: it is centred with auto margins and keeps its place whatever the theme does to a button on hover.
- The lists of the dialog to change or copy permissions sit right under their search, with no box around them and a fixed height, so the search never moves while one types.
- A long name ends with an ellipsis in the user menu, in the cards of the accounts and in the fixed column of a list on a narrow screen, so nothing scrolls sideways.
- An empty list keeps the height of the list and its pager, and the two people of a delegation show their pictures at the same size.
- The dates of the dialogs keep even gaps on a narrow screen, and a clicked button, checkbox or switch shows no halo.
- The cards of "My delegated accounts" stay inside a narrow screen, whatever the length of an email, with even gaps between them.
- The list of the dialog that copies the permissions of another delegation takes the room of the dialog, with no empty space under it.
- A select drawn as a menu stays open after the press that opens it, and Escape in the menu closes it without an error of Bootstrap in the console.
- A menu that opens above its select stays next to it when its search makes it shorter.
- The menus grouped in Filters on a narrow screen take the same width, and the search field beside them gives up its width instead of running under them.
- Closing a menu when the window changes size or scrolls no longer raises an error in the console.

## [1.2.0-m503] - 2026-11-11

Line for Moodle 5.3. The same delivery for Moodle 4.5 to 5.2 is 1.2.0-m405.

### Changed

- Only site administrators can set a session permission to Allow, because it gives a delegated session a capability that its account may not have. Copying permissions that include an Allow needs the same right. Preventing and prohibiting stay with whoever holds `local/delegateaccount:managepermissions`.
- Revoking a delegation ends the sessions that are open through it at once, instead of at their next request.
- Every list keeps the same height whatever it holds: with few rows there is empty space below them, with many it scrolls and the header stays in view.

## [1.1.1-m503] - 2026-11-11

Line for Moodle 5.3. The same delivery for Moodle 4.5 to 5.2 is 1.1.1-m405.

### Changed

- The notice that asks to create a role with the permission to use delegated accounts is no longer a banner on the management page and on the form to add authorised users. It is a help icon next to the description of the **Authorised users** tab, shown to those who can define roles until a role grants the permission.
- The guided tours moved to the `tours` folder and their titles and texts are Moodle language strings instead of fixed English text, so they can be translated. Tours already imported by earlier versions are kept as they are.
- On upgrade, the guided tours that an earlier version imported and nobody edited are moved to language strings where they are, so they keep their identifier, whether they are enabled and what each person has already seen of them. A tour that an administrator edited or deleted is left as it is.

## [1.1.0-m503] - 2026-11-09

Line for Moodle 5.3. The same delivery as 1.1.0-m405, below, with the screens built as React components in TypeScript,
mounted by Moodle's own core/react_autoinit, instead of AMD modules and Mustache.

## [1.1.0-m405] - 2026-11-06

Line for Moodle 4.5 to 5.2. The same delivery for Moodle 5.3 is 1.1.0-m503.

### Added

- Session permissions: Not set, Allow, Prevent or Prohibit for any capability in the sessions opened through a delegation,
  for every delegation of the site and for each delegation, applied to the session without creating any role. The
  delegation's own setting wins over the site's, and Not set keeps what the roles of the account give.
- A searchable, paged permission editor in the settings and in the page of each delegation, with a copy from another
  delegation, and a dialog that changes or copies the overrides of many delegations at once, also of every delegation that
  matches a list.
- The capability `local/delegateaccount:managepermissions`, needed to change session permissions. No role has it by default.
- A list of every delegation of the site on the management page, with bulk changes of period, permissions and revocation.
- A page for each delegation with its details, its history and its session permissions.
- Web services for the lists and the session permissions, used by the pages.
- Guided tours that show people with delegations where to find and how to open them.

### Changed

- Every page is drawn with the Didactika design system: page headers, filter chips with counts, searchable lists with
  sortable columns and a pager, a floating bar for selections, and confirmations that name what is lost.
- The settings are grouped in tabs: Delegations, Notifications, Messages and Session permissions.
- "My delegated accounts" shows the accounts as cards, each with the button that opens it.
- The activity report filters as one types and keeps its filters in the address.
- The lists open with their first page already drawn, without waiting for a request. A page holds 12, 24, 48 or 96 rows,
  or all of them; the pager offers only the sizes smaller than the list.
- The quick actions of a row keep their place in every row, each in the colour of what it does; the ones a delegation does
  not allow are shown disabled.
- The permission editor scrolls inside a box of fixed height, with the name of each component as the head of its group.
- The dialogs of the plugin are drawn with the design system.
- The management page is called "Delegated accounts" in the administration.
- New "Delegated session capabilities" tab in the plugin settings, next to the existing settings. Administrators set Allow, Prohibit or Not set for each capability in delegated sessions and can add any capability. Editing the own profile is prohibited by default. The rules apply only to sessions opened through a delegation and change no role.
- Two guided tours for Moodle's User Tours, imported automatically on install and upgrade from the `tour_*.json` files. They are shown once, only to people who have an active delegation, and explain the "Delegated accounts" user menu entry and the "My delegated accounts" page.

## [1.0.0-m405] - 2026-10-14

First public release.

- Delegations that let an authorised user log in as another account through
  Moodle's "Log in as", with a start date, an optional end date and revocation.
- Access is checked when a delegated account is opened and on every request of
  the delegated session, so revoked or expired delegations, users who lost
  permission and suspended or administrator targets end the session.
- Management pages to create, edit and revoke delegations in bulk, a details
  view and a per-delegation activity report built on the site's log store.
- A "Delegated accounts" entry in the user menu and a "My delegated accounts"
  page for authorised users.
- Granular capabilities, with `local/delegateaccount:manage` granting every
  management action unless a specific capability is set to Prevent or Prohibit.
- Site limits for delegations per user, duration, bulk actions and protection of
  site administrator accounts.
- Optional notifications when access is granted or revoked, with a subject and
  message per installed language.
- Events for every change, Privacy API support and a restricted web service.
