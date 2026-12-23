---
title: Incident response
sidebar_position: 1
description: Classification, diagnosis, service restoration and post-incident review.
tags: [Defects, Rollback, Monitoring]
---

<Figure caption="Restore the site first, and look for the cause afterwards.">

![Notice and write down what you see, assess how bad it is, restore by rolling back first, tell users and the team, fix the cause properly, then learn with a short written review](./img/incident-steps.svg)

</Figure>

## 1. Classify the severity

The following levels are a recommended baseline. Agree the final values with the business.

| Level | Example | Response time | Update frequency |
|---|---|---|---|
| Critical | The site is down, or personal information is exposed | 15 minutes | 30 minutes |
| High | A main form or journey fails for many visitors | 1 hour | 2 hours |
| Medium | A block is broken, but there is another way | 1 working day | When it changes |
| Low | A small layout or spelling problem | Next planned release | When fixed |

Where the severity is unclear, assign the higher level.

## 2. Assign an incident lead

Critical and high incidents require one incident lead, who makes decisions and maintains the incident log while others investigate.

## 3. Isolate the fault

Open the same page in these places, in this order:

| Address | If it is broken here | Look at |
|---|---|---|
| Production only | `.aem.live` works | CDN, DNS or certificate |
| `.aem.live` and production | `.aem.page` works | Published content |
| `.aem.page` and `.aem.live` | One page only | That page's content |
| `.aem.page` and `.aem.live` | Many pages | Code on `main`, or site settings |

Then identify recent changes: code merged, pages published, settings, the tag manager, the CDN, or another company's service.

## 4. Restore the site

- **Something was just released:** [roll it back](../../c-build-and-publish/release/roll-back.md). Investigate the cause afterwards.
- **A third-party script is the cause:** turn it off in the tag manager.
- **A setting was changed:** put back the old value from [your record](../../b-platform-setup/eds-configuration/site-settings.md#maintain-a-configuration-record).
- **Adobe may have a problem:** check [Adobe's status page](https://status.adobe.com/), then contact Adobe.

## 5. Communicate

State the impact, the current action and the time of the next update. Do not speculate about the cause. Example:

```text
Since 10:15, the application form has not been working for some visitors.
We are restoring the previous version now.
Next update: 11:00.
```

## 6. Post-incident review

Complete a written review within one week of a critical or high incident:

- timeline of events
- method of detection
- resolution
- root cause
- two or three actions, each with an owner and a date

The review addresses process and system causes, not individual fault.

## Contact list

Maintain the completed list in a private location. This site is public, so **do not add names or numbers here**.

| Contact | When to use it |
|---|---|
| Release manager | Any critical or high incident |
| Tech lead and deputy | Code or settings |
| Content lead | Wrong or missing content |
| Network team | CDN, DNS or certificate |
| Security and privacy teams | Personal information, or a leaked secret |
| Adobe support | EDS or AEM is not working |

## Contact Adobe

Your support route depends on your contract, so check it before you need it. Include:

- your organisation, site and an example address
- when it started, with the time zone
- what you expected, and what happened
- how many visitors are affected
- what you have already tried

## Report a defect

Record non-urgent defects in a ticket with the following template:

```text
Page address:
Environment (branch, preview, live or production):
Device and browser:
Steps to reproduce:
Expected result:
Actual result:
Frequency:
Screenshot or console message:
```
