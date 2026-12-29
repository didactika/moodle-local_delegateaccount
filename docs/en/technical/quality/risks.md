---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Risks

Exposure: high, medium or low. Architecture: yes when the risk can change the structure of the plugin.

| ID | Risk | Exposure | Architecture | Mitigation | Use cases |
| --- | --- | --- | --- | --- | --- |
| R-001 | Someone opens an account with an access that has ended. | high | yes | The access is checked when it starts and on every request, and a revocation ends the open sessions. | openDelegatedAccount, verifySession, revokeDelegations |
| R-002 | A delegation is used to become an administrator. | high | yes | The accounts of administrators are protected by default, and only an administrator can add permissions to a session. | createDelegations, editSessionPermissions, changePermissions, setSiteLimits |
| R-003 | Moodle changes how it keeps the permissions of a session. | high | yes | One class applies them, with automatic tests on every supported version. | verifySession, editSessionPermissions |
| R-004 | The plugin stops the pages of the site during an upgrade. | high | yes | The hooks wait for the tables, and a failure never reaches the page. | verifySession, findAccounts |
| R-005 | A bulk action gives an access to the wrong people. | medium | no | The site limits its size, each revocation asks for confirmation and the history says who did it. | createDelegations, editDelegations, revokeDelegations |
| R-006 | The two lines of the plugin stop behaving the same. | medium | no | Both share the services and their tests; only the screens differ. | findDelegations, editSessionPermissions |
