---
title: Connect an integration
summary: Enable the web service and create a token for a system that manages delegations.
order: 61
---

## Who and what you need

A site administrator, and a dedicated user for the integration with only the capabilities it needs: `local/delegateaccount:view`, `create`, `update`, `revoke` or `viewactivity`, plus `webservice/rest:use`.

## Steps

1. In **Site administration > General > Advanced features**, enable web services.
2. In **Site administration > Server > Web services > Manage protocols**, enable REST.
3. Go to **Site administration > Server > Web services > External services**.
4. In the row **Delegated account management**, select **Edit** (2) and enable the service.
5. In the same row, select **Authorised users** (1) and add the integration user.
6. In **Manage tokens**, create a token for that user and service.
7. Send your first request.

![The external services page with Delegated account management, its Authorised users link (1) and Edit (2)](asset:en/external-service.png)

```text
GET https://moodle.example/webservice/rest/server.php
?wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_get_delegations&status=active&page=0&perpage=25
```

## Result

The call returns the total and the delegations of the page. Keep the token in a secret store, and never log request URLs that contain it. The functions and their parameters are in the [web-services reference](page:reference/web-services).
