---
title: Verify the connection
sidebar_position: 5
description: Validation of code and content synchronisation.
tags: [Preview, Troubleshooting]
---

Verify the connection before development starts.

## Steps

1. Preview a page. Use Sidekick for documents, or publish to preview from AEM.
2. Open the preview site:

   ```text
   https://main--<repo>--<owner>.aem.page/
   ```

3. **Content:** confirm that the project text and images are displayed.
4. **Code:** confirm that fonts, colours and layout are applied.
5. Install the AEM Sidekick browser extension for every author.

<Figure caption="A new site created from the document-based boilerplate, as it first appears.">

![The Adobe boilerplate home page with a header menu, a large banner image and sample text](./img/new-site.png)

</Figure>

## Troubleshooting

| Symptom | Likely cause | Resolution |
|---|---|---|
| Page not found (404) | The page has not been previewed, or the path is wrong | Preview the page and check the address. |
| Text without styling | The code has not reached EDS | **GitHub:** check that AEM Code Sync has access to the repository, then push a commit. **Azure DevOps:** see [Troubleshooting](../../c-azure-devops-and-github/ci-cd/azure-devops.md#troubleshooting). |
| Styling without content, or Adobe's sample content | The content source is wrong | Check the address in [Connect the content source](./connect-the-content-source.md). |
| AEM reports that publishing failed | The technical account has no permission on the site | See [Authorise AEM to publish to EDS](./create-the-aem-site.md#authorise-aem-to-publish-to-eds). |
| Header or footer is empty | The navigation or footer page has not been previewed | Preview `/nav` and `/footer`. |
| The branch address does not open | The name is too long or has characters that are not allowed | See [Branch naming](../../c-azure-devops-and-github/code-repository/branches.md#branch-naming). |

## Next step

[Site configuration](../site-configuration/index.md).
