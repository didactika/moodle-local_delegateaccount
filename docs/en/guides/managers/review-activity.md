---
title: Review what was done through a delegation
summary: Every event recorded while an account was used through a delegation.
order: 34
---

## Who and what you need

A manager, or someone with `local/delegateaccount:viewactivity`, and a standard log store enabled on the site.

## Steps

1. Find the delegation ([how](page:guides/managers/find-delegations)).
2. Select the activity icon at the end of the row, or **View delegated activity** on the page of the delegation.
3. Type in **Search events** (1) to narrow the list.
4. Open **Date** (2) to limit it to a period.

![The activity report with the search box (1) and the Date menu (2), listing time, event, place, affected user and IP](asset:en/review-activity.png)

## Result

The report lists each event of that delegation period only, with its time, the event, where it happened, the affected user and the IP address. **Date** offers today, the last seven days, the current month, the last thirty days or two dates of your choice.

The plugin keeps no activity of its own: the report reads the site log, so it follows your log retention settings. If it is empty, see [Troubleshooting](page:guides/troubleshooting).
