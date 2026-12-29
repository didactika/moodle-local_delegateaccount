---
title: Set up notifications
summary: Tell the people involved when access is granted or revoked, in their language.
order: 43
---

## Who and what you need

A site administrator.

## Choose when and whom to notify

1. Go to **Site administration > Plugins > Local plugins > Delegated account settings**.
2. Select the **Notifications** tab.
3. Choose the **Notification policy** (1).
4. Choose the **Notification recipients** (2).
5. Select or clear **Notify when a delegation is revoked** (3).
6. Select **Save changes**.

![Notification policy (1), recipients (2), notify on revocation (3) and Send a test notification (4)](asset:en/settings-notifications.png)

## Write your own texts

1. Select the **Messages** tab.
2. Choose the **Message** (1) and the **Language** (2).
3. Type the **Subject** (3) and the **Message** (4). An empty field uses the built-in text.
4. Select **Save changes**.

![The Messages tab with the message (1) and language (2) menus, the subject (3) and the message (4)](asset:en/settings-messages.png)

The page lists the placeholders you can use, such as `{$a->delegateduser}`. Each recipient gets the message in their profile language, or in the site language when theirs is not installed.

## Send yourself a test

1. Save your changes.
2. In the **Notifications** tab, select **Send a test notification** (4 in the first capture).
3. Choose the **Language** (1) and the **Notification** (2).
4. Select **Send a test notification** (3).

![The test notification form with Language (1), Notification (2) and Send a test notification (3)](asset:en/test-notification.png)

## Result

You receive the message twice, as each of the two recipients would. Notifications use the **Delegated account notifications** provider, sent as web and email notifications by default, which each person can change in their notification preferences. The emails are sent by the support contact of the site, set in **Site administration > Server > Support contact**, and the built-in message is signed by that contact; without one they come from the no-reply address under the name of the site.
