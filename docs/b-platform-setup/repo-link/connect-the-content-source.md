---
title: Connect the content source
sidebar_position: 2
description: Tell EDS where your pages are, for documents or Universal Editor.
tags: [Content source, Universal Editor, Document-based authoring]
---

The content source is the place EDS reads pages from. Follow the part that matches your [authoring approach](../../a-foundation/solution-overview/authoring-approach.md).

| Authoring approach | Content source |
|---|---|
| Document-based | A Document Authoring, SharePoint or Google Drive folder |
| Universal Editor | Your AEM author environment |

## Document-based authoring

**Document Authoring (da.live)** is the quickest choice:

1. [Install AEM Code Sync](./install-aem-code-sync.md) on the repository.
2. Open [da.live/start](https://da.live/start) and sign in with your Adobe account.
3. Paste the full address of your GitHub repository and continue.
4. Choose the demo content if you want sample pages to start from.
5. Open the `index` page, use the paper plane button, then **Preview**.

**SharePoint or Google Drive:**

1. Create a folder for the site.
2. Share the folder with the account given in Adobe's guide, so that EDS can read it.
3. Set the folder as the content source in the site configuration, using the tools at [tools.aem.live](https://tools.aem.live/).

New document-based projects keep this setting in the configuration service. Older projects may still have it in a file called `fstab.yaml`.

## Universal Editor

Do these steps **before** you install AEM Code Sync.

1. Open `fstab.yaml` in the repository.
2. Replace the sample address with your own AEM author environment, repository owner and repository name:

   ```yaml title="fstab.yaml"
   mountpoints:
     /:
       url: "https://<aem-author>/bin/franklin.delivery/<owner>/<repo>/main"
       type: "markup"
       suffix: ".html"
   ```

3. Commit the change to `main`.
4. [Install AEM Code Sync](./install-aem-code-sync.md). It copies this address into the configuration service.
5. On the setup page, check that the content source address is yours.

After that, the configuration service holds the setting and `fstab.yaml` is no longer used. To change the address later, use [tools.aem.live](https://tools.aem.live/).

AEM also needs a site to edit and permission to publish to EDS. Follow **Create the site in AEM** and **Let AEM publish to EDS** on the Universal Editor tab of [Step 2: Create the site](../../start-here/step-2-create-the-site.md).

:::danger[Check the sample address is gone]
The boilerplate points to Adobe's own demo environment. If you leave it, your site shows Adobe's content, not yours.
:::

## Learn more

- [Set up AEM Sites as a content source](https://www.aem.live/developer/ue-tutorial), in Adobe's documentation
- [Developer tutorial](https://www.aem.live/developer/tutorial), for document-based projects
