---
title: Check the connection
sidebar_position: 3
description: Confirm that code and content reach the preview site, and fix common problems.
tags: [Preview, Troubleshooting]
---

Check the connection before anyone starts building, so that later problems are easier to trace.

## Steps

1. Preview a page. Use Sidekick for documents, or publish to preview from AEM.
2. Open the preview site:

   ```text
   https://main--<repo>--<owner>.aem.page/
   ```

3. Check the **content**: the text and images are your own.
4. Check the **code**: the page has fonts, colours and layout, not plain unstyled text.
5. Install the AEM Sidekick browser extension for every author.

<Figure caption="A new site created from the document-based boilerplate, as it first appears.">

![The Adobe boilerplate home page with a header menu, a large banner image and sample text](./img/new-site.png)

</Figure>

## If something is wrong

| What you see | Likely cause | What to do |
|---|---|---|
| Page not found (404) | The page has not been previewed, or the path is wrong | Preview the page and check the address. |
| Text without styling | The code has not reached EDS | Check that AEM Code Sync has access to the repository, then push a small change. |
| Styling without content, or Adobe's sample content | The content source is wrong | Check the address in [Connect the content source](./connect-the-content-source.md). |
| Header or footer is empty | The navigation or footer page has not been previewed | Preview `/nav` and `/footer`. |
| The branch address does not open | The name is too long or has characters that aren't allowed | See [Name your branches](../code-repository/branches.md#name-your-branches). |

## Next step

Set up environments, redirects and other site features. See [EDS configuration](../eds-configuration/index.md).
