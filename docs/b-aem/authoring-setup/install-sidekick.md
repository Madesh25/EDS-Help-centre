---
title: Install Sidekick
sidebar_position: 3
description: Installation of the browser extension for preview and publication.
tags: [Sidekick, Preview, Publish]
---

**AEM Sidekick** is a browser extension that provides preview, publish and unpublish actions for the current page.

| Authoring tool | Required |
|---|---|
| Google Docs, Word or SharePoint | Yes |
| Document Authoring (da.live) | Optional. The editor includes preview and publish actions. Sidekick is required for some unpublish operations. |
| Universal Editor | No. AEM provides these actions. |

## Steps

1. Use Chrome, Edge or another Chromium-based browser.
2. Open Adobe's [Sidekick page](https://www.aem.live/docs/sidekick) and follow the link to the Chrome Web Store.
3. Select **Add to Chrome**, or **Get** in Edge. Edge may first ask you to allow extensions from other stores.
4. Pin the extension: open the browser extensions menu, then select the pin next to **AEM Sidekick**.
5. Open your site's preview address, `https://main--<repo>--<owner>.aem.page/`.
6. Select the Sidekick icon. A toolbar appears on the page.
7. Sign in if prompted.

To use Sidekick on the production domain as well, open the icon's menu while you are on the preview site and add the project.

## Verification

1. Open a test document in your content folder.
2. Open Sidekick and select **Preview**.
3. The page opens on the `.aem.page` address.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Installation is blocked | Extensions may be restricted by company policy. Request approval for **AEM Sidekick** from IT. |
| The toolbar does not appear | Check that you are on the site or in its content folder, then select the icon again. |
| There is no **Publish** button | You may not be signed in, or your role may not allow it. |
| The extension stops responding | Remove the extension, install it again and sign in. |

## Next step

[Languages and multiple sites](./languages-and-sites.md), if the project needs them. Otherwise, [Code repository](../../c-azure-devops-and-github/code-repository/index.md).
