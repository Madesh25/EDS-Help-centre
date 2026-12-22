---
title: 18. Change control
sidebar_position: 2
description: How a request becomes a live change, who approves it, and when it is finished.
sidebar_custom_props:
  summary: Requests, approvals
tags: [Change control, Definition of done]
---

Change control makes sure that every change is wanted, checked and recorded. Keep it light: a spelling correction shouldn't need a meeting.

<Figure caption="Every change follows the same path. Small changes move through it quickly.">

![Ask with one ticket per change, agree its value, size and risk, make the code or content, check it on preview, get approval from the right person, release by merging or publishing, then record it in the release note](./img/change-steps.svg)

</Figure>

## Types of change

This table is a starting point. Replace it with your organisation's rules if they differ.

| Type | Examples | Who approves | Ticket? |
|---|---|---|---|
| Small content change | Spelling, a new picture | See [Agree who approves](../../c-build-and-publish/publishing/approve-and-schedule.md#agree-who-approves) | No |
| Content change | New page, new offer | Content owner | Yes |
| Code change | New block, new style | Reviewer, then product owner | Yes |
| Settings change | Access, headers, CDN | Tech lead and a second administrator | Yes |
| Tag manager change | New tag or event | Analyst, and privacy team for a new supplier | Yes |
| Urgent fix | The site is broken | Release manager | Afterwards, the same day |

## Ask for a change

Use one ticket for each change:

```text
What is needed, and for whom:
Why now:
How we will know it works:
Pages affected:
Needed by:
Requested by:
```

The product owner agrees the priority. The developer or author adds the size and any risk.

## Urgent changes

An urgent fix may skip the queue, but not the checks:

1. Use a `hotfix/` branch, and change as little as possible.
2. Check it on the branch preview.
3. Get one approval, from someone who didn't write it.
4. Merge it and check the live site.
5. Complete the ticket and the release note the same day.

## Quiet periods

Agree dates when only urgent fixes go live, such as holidays or your busiest days. Tell everyone at least two weeks before.

## Definition of done

A change is finished when all of these are true:

- [ ] It meets the ticket's acceptance criteria.
- [ ] Linting passes, and the pull request was approved with a preview address.
- [ ] It works at every screen size and with a keyboard, and the page is still fast.
- [ ] Authors can use it without a developer's help.
- [ ] Tracking is checked.
- [ ] The content is published, and the live site has been checked.
- [ ] The release note is written.

## Keep this SOP up to date

1. If a step is wrong or missing, open an issue or a pull request in this site's repository.
2. Review the whole SOP after each major release, and at least once a year.
3. Add a line to the [revision history](../../a-foundation/document-control/index.md#revision-history).

## Keep improving

- Try changes with an experiment, such as an A/B test, and measure the result before you keep them.
- Compare `scripts/aem.js` with Adobe's boilerplate every three months, and update it through a normal pull request.
- Remove blocks, tags and pages that nobody uses.
