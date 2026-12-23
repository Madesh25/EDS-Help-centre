---
title: Preview and publish a page
sidebar_position: 1
description: Preview, review and publication of a page.
toc_max_heading_level: 2
tags: [Preview, Publish, Sidekick, Universal Editor]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This procedure applies to new pages and to changes to existing pages.

## Preview the page

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

**In Document Authoring (da.live):**

1. Open the page and finish your edits.
2. Use the paper plane button, then **Preview**.

**In Google Docs, Word or SharePoint:**

1. Open the document and finish your edits.
2. Open AEM Sidekick, the browser extension for authors.
3. Select **Preview**.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. Open the page in Universal Editor and finish your edits.
2. Select **Publish** and choose **Preview** as the destination.

</TabItem>
</Tabs>

The page is now at:

```text
https://main--<repo>--<owner>.aem.page/<page>
```

## Check the preview

- [ ] The text is correct and the headings are in order.
- [ ] Every image appears and has a description (alt text).
- [ ] Links resolve to the correct destination. None of them point to an `.aem.page` address.
- [ ] The page title and description are filled in.
- [ ] The page works on a phone as well as a computer.
- [ ] The header and footer appear.

## Request a review

Send the preview URL to the content approver, with a description of the change and the publication date. See [Approve and schedule](./approve-and-schedule.md).

Changes made after approval require a new preview and approval.

## Publish the page

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

- **Document Authoring:** use the paper plane button, then **Publish**.
- **Google Docs, Word or SharePoint:** open Sidekick, then select **Publish**.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

- **From the editor:** select **Publish** and choose **Live**.
- **From the AEM Sites console:** select the page, then **Quick Publish**. This publishes directly to the live site.
- **To choose the destination or a time:** in the console, use **Manage Publication**.

</TabItem>
</Tabs>

If the page uses a new or changed fragment or sheet, publish that first. See [Publish shared content](./publish-shared-content.md).

## Verification

1. Open the page on the production domain, in a private browser window.
2. If you do not have a domain yet, use `https://main--<repo>--<owner>.aem.live/<page>`.
3. Check that your change is there.
4. For a new page, check that it appears in any listing or menu it should be in.

## Bulk publishing

To publish several pages:

- **Document Authoring:** use the **Bulk operations** app. Paste the list of addresses, run a preview, check a sample, then run the publish.
- **AEM Sites:** select several pages in the console, then **Manage Publication**.

Validate the list before proceeding. Bulk preview includes any unfinished edits on the listed pages.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Page not found (404) on preview | The page has not been previewed, or the address is wrong. Use lower-case letters and hyphens. |
| Page not found (404) on live | It was previewed but not published. |
| The previous version is still displayed on your domain | Refresh with `Ctrl + F5`. If `.aem.live` is right and your domain is wrong, ask the site administrator to check the CDN's push invalidation. |
| There is no **Publish** button | Sign in first. If it is still missing, ask the site administrator for permission to publish. |
| Publishing fails with an error | Read the message, then check the images. Very large image files can stop a page from publishing, so make them smaller and try again. |
| AEM reports success, but the page does not change | AEM can skip pages that EDS is not set up to receive. Ask the site administrator to check the path mapping. |
| The header or footer is missing | The `nav` or `footer` fragment is not published. |

## Next step

[Publish shared content](./publish-shared-content.md)
