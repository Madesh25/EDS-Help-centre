---
title: Install Sidekick
sidebar_position: 1
description: Add the browser extension that authors use to preview and publish.
tags: [Sidekick, Preview, Publish]
---

**AEM Sidekick** is a browser extension with buttons to preview, publish and unpublish the page you are looking at.

| You write in | Do you need it? |
|---|---|
| Google Docs, Word or SharePoint | Yes |
| Document Authoring (da.live) | Not for everyday work, because the editor has its own buttons. It is useful for unpublishing. |
| Universal Editor | No. Use the buttons in AEM. |

## Steps

1. Use Chrome, Edge or another Chromium-based browser.
2. Open Adobe's [Sidekick page](https://www.aem.live/docs/sidekick) and follow the link to the Chrome Web Store.
3. Select **Add to Chrome**, or **Get** in Edge. Edge may first ask you to allow extensions from other stores.
4. Pin the extension: open the browser's puzzle-piece menu, then select the pin next to **AEM Sidekick**.
5. Open your site's preview address, `https://main--<repo>--<owner>.aem.page/`.
6. Select the Sidekick icon. A toolbar appears on the page.
7. Sign in if it asks you to.

To use Sidekick on your own domain as well, open the icon's menu while you are on the preview site and add the project.

## Check it worked

1. Open a test document in your content folder.
2. Open Sidekick and select **Preview**.
3. The page opens on the `.aem.page` address.

## If something is wrong

| What you see | What to do |
|---|---|
| The browser won't install it | Your company may block extensions. Ask IT to allow **AEM Sidekick**. |
| The toolbar doesn't appear | Check that you are on the site or in its content folder, then select the icon again. |
| There is no **Publish** button | You may not be signed in, or your role may not allow it. |
| It stopped working | Remove the extension, install it again and sign in. |

## Next step

[Plan the content model](./content-modelling.md)
