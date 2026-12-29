---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Project configuration

| Item | Value |
| --- | --- |
| Language | PHP 8.1 or later, JavaScript, SCSS |
| Framework | Moodle 4.5 to 5.2 (`version.php:31`) |
| Persistence | Database of Moodle, tables in `db/install.xml:2` |
| Tests | PHPUnit, Behat |
| Build | Grunt of Moodle for the scripts, and `tools/build-styles.mjs` for the styles |
| Continuous integration | `.github/workflows/ci.yml` |

## Site settings

They are in `settings.php:30` and described in [Settings](page:reference/settings).

## Environment variables

None: the plugin only reads the configuration of Moodle.
