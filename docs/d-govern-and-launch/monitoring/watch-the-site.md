---
title: Site monitoring
sidebar_position: 1
description: Uptime alerts, real-user performance and broken page reports.
tags: [Monitoring, Core Web Vitals, Performance]
---

## Set up an uptime check

1. Select an uptime monitoring tool.
2. Check the home page and one important page on your **production domain** every minute or two.
3. Make it look for a word that should be on the page, not only for a reply from the server.
4. Send alerts to a group, not to one person.
5. Test it: point a check at a non-existent URL and confirm that the alert is received.

Also check when your certificate and domain name expire, and set a reminder a month before.

## Measure speed for real visitors

**Core Web Vitals** are Google's three measures of page experience:

| Measure | What it means | Good |
|---|---|---|
| LCP | How long the main content takes to appear | 2.5 seconds or less |
| INP | How quickly the page responds | 200 milliseconds or less |
| CLS | Unexpected layout movement | 0.1 or less |

Each threshold applies to the 75th percentile of visits.

- **PageSpeed Insights** shows results from real visitors at the top, once the site has enough traffic.
- **Search Console** shows which groups of pages are slow.
- **Operational Telemetry** is Adobe's own measurement for EDS sites. See [Adobe's guide](https://www.aem.live/docs/rum), and ask Adobe how to open your site's reports.

Check the results a few days after each release. If a number gets worse, see [Diagnose a lower score](../../c-build-and-publish/dev-standards/performance.md#diagnose-a-lower-score).

## Find broken pages

1. In Search Console, open the **Pages** report and look for "Not found (404)".
2. In your analytics, look at visits to the "not found" page and where they came from.
3. For each address, add a redirect, fix the link, or leave it if the page was removed on purpose.

## Monitoring schedule

| Frequency | Activity | Owner |
|---|---|---|
| After each release | The live site, errors, main journeys | Developer |
| Every week | Broken pages and form results | Author |
| Every month | Speed, search results, analytics | Analyst, developer |
| Every three months | Access, content that is due for a check | Site administrator, authors |
| Every year | A full check of accessibility, security and this SOP | Whole team |

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The site is down | [Handle it as an incident](../../e-support-and-improve/incidents/handle-an-incident.md). |
| Speed got worse without a release | Review recent content, such as large pictures or videos, and at changes in the tag manager. |
| There is no data for real visitors | The site needs more visits. Use Lighthouse until then. |

## Next step

[Analytics and tracking](./analytics-and-tracking.md)
