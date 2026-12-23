---
title: 19. Change control
sidebar_position: 2
description: Change types, approvals, urgent changes and definition of done.
sidebar_custom_props:
  summary: Requests, approvals
tags: [Change control, Definition of done]
---

Change control ensures that every change is justified, reviewed and recorded. The level of control is proportionate to the risk.

<Figure caption="Every change follows the same path. Small changes move through it quickly.">

![Ask with one ticket per change, agree its value, size and risk, make the code or content, check it on preview, get approval from the right person, release by merging or publishing, then record it in the release note](./img/change-steps.svg)

</Figure>

## Types of change

The following classification is a recommended baseline. Organisational policy takes precedence.

| Type | Examples | Approver | Ticket required |
|---|---|---|---|
| Minor content change | Spelling correction, image replacement | See [Approval matrix](../../c-build-and-publish/publishing/approve-and-schedule.md#approval-matrix) | No |
| Content change | New page, new offer | Content owner | Yes |
| Code change | New block, new style | Reviewer, then product owner | Yes |
| Settings change | Access, headers, CDN | Tech lead and a second administrator | Yes |
| Tag manager change | New tag or event | Analyst, and privacy team for a new supplier | Yes |
| Urgent fix | Loss of service or function | Release manager | Retrospectively, the same day |

## Submit a change request

Use one ticket for each change:

```text
Requirement and audience:
Justification:
Acceptance criteria:
Pages affected:
Needed by:
Requested by:
```

The product owner agrees the priority. The developer or author adds the size and any risk.

## Urgent changes

Urgent fixes are prioritised, but remain subject to all checks:

1. Use a `hotfix/` branch, and change as little as possible.
2. Check it on the branch preview.
3. Get one approval, from someone who did not write it.
4. Merge it and check the live site.
5. Complete the ticket and the release note the same day.

## Change freeze periods

Define the dates on which only urgent fixes are released, such as holidays and peak trading days. Give at least two weeks' notice.

## Definition of done

A change is finished when all of these are true:

- [ ] It meets the ticket's acceptance criteria.
- [ ] Linting passes, and the pull request was approved with a preview address.
- [ ] It works at every screen size and with a keyboard, and the page is still fast.
- [ ] Authors can use it without a developer's help.
- [ ] Tracking is checked.
- [ ] The content is published, and the live site has been checked.
- [ ] The release note is written.

## SOP maintenance

1. If a step is wrong or missing, open an issue or a pull request in this site's repository.
2. Review the whole SOP after each major release, and at least once a year.
3. Add a line to the [revision history](../../a-foundation/document-control/index.md#revision-history).

## Continuous improvement

- Validate significant changes with an experiment, such as an A/B test.
- Compare `scripts/aem.js` with Adobe's boilerplate every three months, and update it through a normal pull request.
- Remove unused blocks, tags and pages.
