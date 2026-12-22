---
title: Preview and publish a page
sidebar_position: 1
description: Check a page on the preview site, then put it live.
toc_max_heading_level: 2
tags: [Preview, Publish, Sidekick, Universal Editor]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Use these steps for a new page and for every change to an existing one.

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
- [ ] Links go to the right place. None of them point to an `.aem.page` address.
- [ ] The page title and description are filled in.
- [ ] The page works on a phone as well as a computer.
- [ ] The header and footer appear.

## Ask for a review

Send the preview address, not a screenshot, to the person who approves the content. Say what changed and when it should go live. See [Approve and schedule](./approve-and-schedule.md).

If you edit the page after it is approved, preview it and ask again.

## Publish the page

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

- **Document Authoring:** use the paper plane button, then **Publish**.
- **Google Docs, Word or SharePoint:** open Sidekick, then select **Publish**.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

- **From the editor:** select **Publish** and choose **Live**.
- **From the AEM Sites console:** select the page, then **Quick Publish**. This goes straight to the live site.
- **To choose the destination or a time:** in the console, use **Manage Publication**.

</TabItem>
</Tabs>

If the page uses a new or changed fragment or sheet, publish that first. See [Publish shared content](./publish-shared-content.md).

## Check it worked

1. Open the page on your own domain, in a private browser window.
2. If you don't have a domain yet, use `https://main--<repo>--<owner>.aem.live/<page>`.
3. Check that your change is there.
4. For a new page, check that it appears in any listing or menu it should be in.

## Publish many pages at once

For more than a few pages, publish them in bulk:

- **Document Authoring:** use the **Bulk operations** app. Paste the list of addresses, run a preview, check a sample, then run the publish.
- **AEM Sites:** select several pages in the console, then **Manage Publication**.

Check the list twice. Previewing in bulk picks up any unfinished edits on those pages, and publishing then sends them live.

## If something is wrong

| What you see | What to do |
|---|---|
| Page not found (404) on preview | The page hasn't been previewed, or the address is wrong. Use lower-case letters and hyphens. |
| Page not found (404) on live | It was previewed but not published. |
| The old version is still on your domain | Refresh with `Ctrl + F5`. If `.aem.live` is right and your domain is wrong, ask the site administrator to check the CDN's push invalidation. |
| There is no **Publish** button | Sign in first. If it is still missing, ask the site administrator for permission to publish. |
| Publishing fails with an error | Read the message, then check the images. Very large image files can stop a page from publishing, so make them smaller and try again. |
| AEM reports success, but the page doesn't change | AEM can skip pages that EDS isn't set up to receive. Ask the site administrator to check the path mapping. |
| The header or footer is missing | The `nav` or `footer` fragment isn't published. |

## Next step

[Publish shared content](./publish-shared-content.md)
