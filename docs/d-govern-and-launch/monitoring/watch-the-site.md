---
title: Watch the live site
sidebar_position: 1
description: Set up alerts, measure speed for real visitors, and find broken pages.
tags: [Monitoring, Core Web Vitals, Performance]
---

## Set up an uptime check

1. Choose an uptime tool. Your company may already have one.
2. Check the home page and one important page on your **production domain** every minute or two.
3. Make it look for a word that should be on the page, not only for a reply from the server.
4. Send alerts to a group, not to one person.
5. Test it: point a check at an address that doesn't exist, and see who is told.

Also check when your certificate and domain name expire, and set a reminder a month before.

## Measure speed for real visitors

**Core Web Vitals** are Google's three measures of how a page feels:

| Measure | What it means | Good |
|---|---|---|
| LCP | How long the main content takes to appear | 2.5 seconds or less |
| INP | How quickly the page responds | 200 milliseconds or less |
| CLS | How much the page jumps | 0.1 or less |

These count for at least three out of four visits.

- **PageSpeed Insights** shows results from real visitors at the top, once the site has enough traffic.
- **Search Console** shows which groups of pages are slow.
- **Operational Telemetry** is Adobe's own measurement for EDS sites. See [Adobe's guide](https://www.aem.live/docs/rum), and ask Adobe how to open your site's reports.

Check the results a few days after each release. If a number gets worse, see [If the score drops](../../c-build-and-publish/dev-standards/performance.md#if-the-score-drops).

## Find broken pages

1. In Search Console, open the **Pages** report and look for "Not found (404)".
2. In your analytics, look at visits to the "not found" page and where they came from.
3. For each address, add a redirect, fix the link, or leave it if the page was removed on purpose.

## A routine that works

| How often | Check | Who |
|---|---|---|
| After each release | The live site, errors, main journeys | Developer |
| Every week | Broken pages and form results | Author |
| Every month | Speed, search results, analytics | Analyst, developer |
| Every three months | Access, content that is due for a check | Site administrator, authors |
| Every year | A full check of accessibility, security and this SOP | Whole team |

## If something is wrong

| What you see | What to do |
|---|---|
| The site is down | [Handle it as an incident](../../e-support-and-improve/incidents/handle-an-incident.md). |
| Speed got worse without a release | Look at recent content, such as large pictures or videos, and at changes in the tag manager. |
| There is no data for real visitors | The site needs more visits. Use Lighthouse until then. |

## Next step

[Analytics and tracking](./analytics-and-tracking.md)
