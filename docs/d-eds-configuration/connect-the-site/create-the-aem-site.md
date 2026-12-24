---
title: Create the site in AEM
sidebar_position: 3
description: Site creation, publishing permission and first preview for Universal Editor projects.
tags: [Universal Editor, Content source, Preview]
---

This procedure applies to **Universal Editor** projects only. Document-based projects continue with [Verify the connection](./check-the-connection.md).

**Outcome:** the site exists in AEM, and a page can be previewed on EDS.

## Prerequisites

- AEM as a Cloud Service, release 2026.4 or later. See [AEM user access](../../b-aem/adobe-setup/aem-user-access.md).
- AEM administrator permission.
- The code and content source are connected. See [Connect the content source](./connect-the-content-source.md).

## Create the site

1. Download the site template linked from Adobe's guide, [Set up AEM Sites as a content source](https://www.aem.live/developer/ue-tutorial).
2. In AEM, open **Sites**, then select **Create**, then **Site from template**.
3. Select **Import** and choose the template file. The import is required once.
4. Select the template and continue.
5. Enter a site title, a site name and the GitHub address of the repository or mirror, then select **Create**.

Where Cloud Manager is used without a GitHub repository, confirm with the AEM administrator that the **Edge Delivery Services Configuration** in AEM contains the EDS organisation and site names.

**Expected result:** the site appears in the **Sites** console, with an `index` page.

## Authorise AEM to publish to EDS

AEM publishes through a technical account, which requires permission on the site.

1. In AEM, open **Tools**, **Cloud Services**, then **Edge Delivery Services Configuration**.
2. Select your site's configuration and open **Properties**.
3. On the **Authentication** tab, copy the technical account ID. It ends in `@techacct.adobe.com`.
4. Open the user admin tool at [tools.aem.live](https://tools.aem.live/) and select your site.
5. Check that **your own email address is listed as Admin**. If it is not, add it first to avoid losing administrative access.
6. Add the technical account ID with the **Config Admin** role.

## Preview a page

1. In AEM Sites, select your site's `index` page and choose **Edit**. Universal Editor opens.
2. Edit the main heading.
3. Select **Publish** and choose **Preview** as the destination.

## Verification

Open the preview URL. The page displays the edited heading.

```text
https://main--<repo>--<owner>.aem.page/
```

## Alternative: one-click creation in Cloud Manager

Cloud Manager can create the repository, the site and the connection in one step. Adobe recommends this option for prototypes, not for production sites.

1. In [Cloud Manager](https://my.cloudmanager.adobe.com/), open the program and select the **Edge Delivery** tab.
2. Select **Create site now**.
3. Enter the project name and select **AEM Authoring**.
4. Select the template and the AEM environment, then **Create site now**.

<Figure caption="One-click site creation. Source: Adobe.">

![The Create Edge Delivery site window in Cloud Manager, with AEM Authoring and the Boilerplate template selected](./img/create-site-now.png)

</Figure>

**Expected result:** the site is listed in the **Edge Delivery** tab with a green status.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| **Site from template** is not available | The user is not an AEM administrator. |
| Publishing fails or a permission is missing | Compare the technical account ID in AEM with the one in the user admin tool. |
| Adobe sample content is displayed | The content source is still Adobe's. See [Connect the content source](./connect-the-content-source.md). |

## Next step

[Add the site to Cloud Manager](./add-to-cloud-manager.md), if the project uses it. Otherwise, [verify the connection](./check-the-connection.md).
