---
title: Compatibility
summary: Supported Moodle versions, the branch and releases of each, and how to move between them.
order: 84
---

| Moodle | Branch | Releases |
|---|---|---|
| 4.5 to 5.2 | `MOODLE_405_STABLE` | `X.Y.Z-m405` |
| 5.3 | `main` | `X.Y.Z-m503` |

The PHP version is the one your Moodle requires.

## Moving to Moodle 5.3

1. Upgrade Moodle following its upgrade notes.
2. Replace the plugin with a `-m503` release in `public/local/delegateaccount`.
3. Run the upgrade.

Your delegations and settings stay.

The screens of the 5.3 line are built with React; the features are the same in both lines.
