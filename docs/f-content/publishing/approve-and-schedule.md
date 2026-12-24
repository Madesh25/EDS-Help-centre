---
title: Approve and schedule
sidebar_position: 4
description: Approval requirements and scheduled publication.
tags: [Publish, Roles, Change control]
---

EDS allows any user with the publish role to publish immediately. The project must define where a second approval is required.

## Approval matrix

The following matrix is a recommended baseline. Adapt it to the policies of the organisation.

| Type of change | Suggested approval |
|---|---|
| Spelling, or a broken link | None. The author checks the preview. |
| New page, or new wording | Another member of the content team |
| Prices, offers, legal or regulated wording | The content owner, and legal or compliance |
| Header, footer or another shared fragment | The site owner |
| Redirects, or removing a page | The site owner, with the SEO owner |

## Request approval

1. Preview the page.
2. Send the approver a message. Use the following template:

   ```text
   Page to approve: https://main--<repo>--<owner>.aem.page/<page>
   Page now live:
   What changed:
   Publish date and time:
   Reply needed by:
   ```

3. Record the approval in the ticket.
4. Publish the approved version. Changes made after approval require a new approval.

## Enforce approval

Where stricter control is required, use one of the following:

- **Limit who can publish.** Ask the site administrator to give authors a role that can preview but not publish, and approvers one that can publish.
- **Use snapshots for a group of pages.** A snapshot captures a fixed set of pages for review. Approving it publishes them all together. See Adobe's [Snapshots and reviews](https://www.aem.live/docs/snapshots-reviews).
- **Use AEM workflows**, if your pages are kept in AEM Sites. See [Enforce the approval](../../a-overview/eds-overview/reference-architecture/delivery-lifecycles.md#enforce-the-approval).

## Schedule publication

| Authoring tool | Procedure |
|---|---|
| AEM Sites and Universal Editor | In the Sites console, select the page, then **Manage Publication**. Choose **Live** and set the time. |
| Document Authoring and other documents | Use Adobe's scheduling feature, for a page or a snapshot. An administrator may need to turn it on, or ask Adobe to. See [Scheduling](https://www.aem.live/docs/scheduling). |

Before using scheduled publication:

1. Check the time zone.
2. Test the schedule with a non-critical page.
3. Confirm that fragments, sheets and code the page needs are already live.
4. Assign an owner to verify the live page at the scheduled time and to publish manually if required.

## Verification

- [ ] The approval is saved with the ticket.
- [ ] The live page matches the version that was approved.
- [ ] Scheduled pages went live at the right time.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A scheduled page did not go live | Publish it by hand, then check the time zone and whether scheduling is turned on for your site. |
| A page went live without approval | If the content is incorrect, [roll it back](../../e-development/release/roll-back.md#roll-back-content). Then check who has permission to publish. |
| You need to know who published a page | Ask the site administrator to look in the [audit log](https://www.aem.live/docs/auditlog). |
