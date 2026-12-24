---
title: Unpublish or delete a page
sidebar_position: 3
description: Controlled removal of a page from the live site.
toc_max_heading_level: 2
tags: [Unpublish, Redirects, Sidekick]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Select the action

| Requirement | Action |
|---|---|
| Remove a page temporarily | **Unpublish** |
| Remove a page permanently | **Delete** |
| Correct an error | Neither. Fix the page and publish it, or [restore an earlier version](../../e-development/release/roll-back.md#roll-back-content). |

:::warning[These actions cannot be reversed]
Neither action has an undo function. After unpublishing, you can publish the page again from its source. After deleting the source, you may not be able to get it back.
:::

## Prepare

1. **Find the links to it.** Check the menu, the footer, listings and other pages, then remove or change those links and publish the changes.
2. **Choose where visitors should go instead.** Pick the closest matching page, not always the home page.
3. **Publish a redirect** from the old address to the new one. See [Publish a sheet](./publish-shared-content.md#publish-a-sheet). Redirects take priority over pages, so visitors never see an error, even before the page is removed.

If there is no suitable page, skip the redirect. Visitors will see "page not found".

## Unpublish the page

You need permission to publish.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

1. Open the page, or its preview address, in your browser.
2. Open AEM Sidekick and sign in.
3. Open the **…** menu and select **Unpublish**.

If you do not see **Unpublish**, your role may not allow it, or your site may show it only after the source document has been removed. Check with the site administrator before you remove anything.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. Open the page in Universal Editor.
2. Open the **…** menu and select **Unpublish**.

You can also select the page in the AEM Sites console and unpublish it from **Manage Publication**.

</TabItem>
</Tabs>

The page leaves the live site. It stays on the preview site, and its source stays where it is.

## Delete the page

Delete a page only after confirming that it is no longer required.

1. Unpublish the page and confirm that dependent pages are unaffected.
2. Keep a copy if your records policy requires one.
3. Delete the source page or document.
4. If the page is still on the preview site, open it there and choose **Delete** from Sidekick's **…** menu. Type `DELETE` to confirm.

## Verification

Open the old address on the production domain, in a private browser window. The expected result is one of the following:

- the new page, if you published a redirect
- "page not found", if you did not

Then check that the page has gone from menus, listings and the site's own search.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The page is still on your domain | Refresh with `Ctrl + F5`. If it has gone from `.aem.live`, ask the site administrator to clear the CDN's copy. |
| It still appears in a listing | Listings can take a few minutes. After that, check whether the list was typed by hand. |
| The wrong page was unpublished | Open its source, preview it, check it and publish it again. If you added a redirect, remove that too. |
| It still appears in Google | Search engines take time to update. For something urgent, use the removals tool in Google Search Console. |

**Accidental publication of confidential information:** unpublish the page and any related images or files immediately, then notify the security or privacy team. Copies may already exist elsewhere.

## Next step

[Approve and schedule](./approve-and-schedule.md)
