---
title: Handle an incident
sidebar_position: 1
description: Get the site working first, then find the cause and learn from it.
tags: [Defects, Rollback, Monitoring]
---

<Figure caption="Restore the site first, and look for the cause afterwards.">

![Notice and write down what you see, assess how bad it is, restore by rolling back first, tell users and the team, fix the cause properly, then learn with a short written review](./img/incident-steps.svg)

</Figure>

## 1. Judge how serious it is

These levels and times are a starting point. Agree your own with the business.

| Level | Example | Start work within | Update people every |
|---|---|---|---|
| Critical | The site is down, or personal information is exposed | 15 minutes | 30 minutes |
| High | A main form or journey fails for many visitors | 1 hour | 2 hours |
| Medium | A block is broken, but there is another way | 1 working day | When it changes |
| Low | A small layout or spelling problem | Next planned release | When fixed |

If you can't decide between two, choose the more serious one.

## 2. Put one person in charge

For critical and high incidents, one person leads. They decide what to do and keep the notes, while others investigate.

## 3. Find where it fails

Open the same page in these places, in this order:

| Address | If it is broken here | Look at |
|---|---|---|
| Production only | `.aem.live` works | CDN, DNS or certificate |
| `.aem.live` and production | `.aem.page` works | Published content |
| `.aem.page` and `.aem.live` | One page only | That page's content |
| `.aem.page` and `.aem.live` | Many pages | Code on `main`, or site settings |

Then ask what changed: code merged, pages published, settings, the tag manager, the CDN, or another company's service.

## 4. Restore the site

- **Something was just released:** [roll it back](../../c-build-and-publish/release/roll-back.md). Don't wait to understand why.
- **A third-party script is the cause:** turn it off in the tag manager.
- **A setting was changed:** put back the old value from [your record](../../b-platform-setup/eds-configuration/site-settings.md#keep-a-record).
- **Adobe may have a problem:** check [Adobe's status page](https://status.adobe.com/), then contact Adobe.

## 5. Tell people

Say what is affected, what you are doing and when you will write again. Don't guess the cause. For example:

```text
Since 10:15, the application form has not been working for some visitors.
We are restoring the previous version now.
Next update: 11:00.
```

## 6. Learn from it

Within a week of a critical or high incident, write one page:

- what happened, with times
- how you found out
- what fixed it
- the cause
- two or three actions, each with an owner and a date

Look at what made the mistake possible, not at who made it.

## Contact list

Copy this to a private place, and fill it in. This site is public, so **don't add names or numbers here**.

| Contact | When to use it |
|---|---|
| Release manager | Any critical or high incident |
| Tech lead, and a stand-in | Code or settings |
| Content lead | Wrong or missing content |
| Network team | CDN, DNS or certificate |
| Security and privacy teams | Personal information, or a leaked secret |
| Adobe support | EDS or AEM isn't working |

## Contact Adobe

Your support route depends on your contract, so check it before you need it. Include:

- your organisation, site and an example address
- when it started, with the time zone
- what you expected, and what happened
- how many visitors are affected
- what you have already tried

## Report a problem

For defects that aren't urgent, create a ticket with this template:

```text
Page address:
Environment (branch, preview, live or production):
Device and browser:
Steps to see the problem:
What I expected:
What happened:
How often (always or sometimes):
Screenshot or console message:
```
