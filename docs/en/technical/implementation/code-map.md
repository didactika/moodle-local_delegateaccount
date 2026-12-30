---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Code map

| Model element | Kind | Code location | Verified |
| --- | --- | --- | --- |
| Delegation | entity | `db/install.xml:2` | yes |
| AuthorisedUser | entity | `classes/manager.php:64` | yes |
| DelegatedAccount | entity | `classes/manager.php:168` | yes |
| SessionPermission | entity | `classes/session_capabilities.php:41` | yes |
| DelegatedSession | entity | `classes/manager.php:370` | yes |
| Notification | entity | `classes/notification_manager.php:26` | yes |
| SiteLimits | entity | `settings.php:39` | yes |
| ActivityRecord | entity | `classes/manager.php:1256` | yes |
| DelegationController | class | `classes/manager.php:26` | yes |
| SessionController | class | `classes/hook/after_config.php:30` | yes |
| SessionPermissionController | class | `classes/session_capabilities.php:41` | yes |
| NotificationController | class | `classes/notification_manager.php:26` | yes |
| ActivityRecordController | class | `classes/external/get_activity_list.php:35` | yes |
| SiteLimitsController | class | `settings.php:34` | yes |
| Status of a delegation | method | `classes/manager.php:853` | yes |
| Decision of access | method | `classes/manager.php:328` | yes |
| Management permissions | class | `classes/permission.php:34` | yes |
| Lists | class | `classes/local/listing.php:30` | yes |
| Rows of the lists | class | `classes/output/exporter.php:33` | yes |
| Installation and upgrade | class | `classes/environment.php:29` | yes |
| Events of Moodle | class | `classes/observer.php:26` | yes |
| Hooks of Moodle | declaration | `db/hooks.php:27` | yes |
| Capabilities | declaration | `db/access.php:27` | yes |
| Web services | declaration | `db/services.php:27` | yes |
| Cache of the session permissions | declaration | `db/caches.php:27` | yes |
| Screens in React | class | `classes/output/component.php:32` | yes |
