---
title: Connect the content source
sidebar_position: 2
description: Content source configuration for document-based and Universal Editor projects.
tags: [Content source, Universal Editor, Document-based authoring]
---

The content source is the location from which EDS reads pages. Follow the procedure for the selected [authoring approach](../../b-aem/authoring-setup/authoring-approach.md).

| Authoring approach | Content source |
|---|---|
| Document-based | A Document Authoring, SharePoint or Google Drive folder |
| Universal Editor | Your AEM author environment |

## Document-based authoring

**Document Authoring (da.live)** is the recommended option:

1. [Install AEM Code Sync](./install-aem-code-sync.md) on the repository.
2. Open [da.live/start](https://da.live/start) and sign in with your Adobe account.
3. Paste the full address of the GitHub repository or mirror and continue.
4. Select the demo content if sample pages are required.
5. Open the `index` page, use the paper plane button, then **Preview**.

These steps require a GitHub repository or mirror. Where Azure DevOps is connected through Cloud Manager, set the Document Authoring folder as the content source at [tools.aem.live](https://tools.aem.live/) instead.

**SharePoint or Google Drive:**

1. Create a folder for the site.
2. Share the folder with the account given in Adobe's guide, so that EDS can read it.
3. Set the folder as the content source in the site configuration, using the tools at [tools.aem.live](https://tools.aem.live/).

New document-based projects keep this setting in the configuration service. Older projects may still have it in a file called `fstab.yaml`.

## Universal Editor

These steps apply to GitHub repositories and mirrors. Complete them **before** installing AEM Code Sync.

Where Azure DevOps is connected through Cloud Manager, set these values in the site configuration at [tools.aem.live](https://tools.aem.live/) instead:

| Field | Value |
|---|---|
| URL | `https://<aem-author>/bin/franklin.delivery/<owner>/<repo>/main` |
| Type | `markup` |
| Suffix | `.html` |

`<aem-author>` has the format `author-p12345-e67890.adobeaemcloud.com`. See [Record the author address](../../b-aem/adobe-setup/program-and-environment.md#record-the-author-address).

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

AEM also needs a site to edit and permission to publish to EDS. See [Create the site in AEM](./create-the-aem-site.md).

:::danger[Replace the sample URL]
The boilerplate references an Adobe demonstration environment. If the URL is not replaced, the site displays Adobe content.
:::

## References

- [Set up AEM Sites as a content source](https://www.aem.live/developer/ue-tutorial), in Adobe's documentation
- [Developer tutorial](https://www.aem.live/developer/tutorial), for document-based projects
