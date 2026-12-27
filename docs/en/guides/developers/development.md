---
title: Development
summary: How the screens of the Moodle 4.5 to 5.2 line are built, and how to rebuild and customise them.
order: 60
---

The screens of this line are Mustache templates driven by AMD modules. The plugin goes in `local/delegateaccount` on Moodle 4.5 and 5.0 and in `public/local/delegateaccount` from 5.1; the commands below run from the root of Moodle.

- **Source and build:** the modules are in `amd/src` and the build that Moodle serves is committed in `amd/build`. Rebuild it with `npx grunt amd`.
- **Structure:** each screen has one module at the root of `amd/src`. The requests to the web services (`repository.js`), the selectors and the events of each feature are in `amd/src/local/`.
- **Templates:** the markup is in `templates/`, and `classes/output/` prepares what the pages give it.
- **Texts:** a module reads its texts with `core/str`.
- **Tests:** the Behat features are in `tests/behat` and the PHPUnit tests in `tests`.
- **Styles:** nested SCSS (`styles.scss` and `scss/`), compiled into `styles.css` by `node tools/build-styles.mjs /path/to/moodle`.
- **Customising a screen:** a theme can override the templates of the plugin, as with any Moodle template.
- **Forms:** the forms that create and edit delegations are Moodle forms.
