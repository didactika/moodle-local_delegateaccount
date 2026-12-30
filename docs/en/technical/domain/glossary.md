---
id: GLO
status: draft
origin: code
sourceOfTruth: code
---

# Glossary

One term for each meaning, in the interface, in the model and in these pages.

| Term | Meaning | Avoid |
| --- | --- | --- |
| Delegation | The permission of one authorised user to open one account, for a period. | assignment |
| Authorised user | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. | helper |
| Delegated account | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. | impersonated account |
| Session permission | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. | temporary role |
| Delegated session | A session opened through a delegation. | remote session |
| Status | Where a delegation is in its life: scheduled, active, expired or revoked. | phase |
| Current delegation | The one that counts for a pair of people: neither revoked nor replaced. | latest delegation |
| Site limits | The settings that bound the delegations of the site. | quota |
