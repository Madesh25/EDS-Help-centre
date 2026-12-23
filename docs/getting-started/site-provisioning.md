---
title: "2. Site provisioning"
sidebar_position: 3
description: Repository creation, code synchronisation and content source configuration.
toc_max_heading_level: 2
tags: [Getting started, Repository, AEM Code Sync, Content source]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** a working preview site at `https://main--<repo>--<owner>.aem.page`.

Record the following values. They are used throughout the configuration:

- `<owner>`: the EDS organisation. On GitHub, this is the organisation or user name.
- `<repo>`: the EDS site. On GitHub, this is the repository name, such as `my-first-site`.

Select the authoring approach and the source control platform. The selection applies to all pages.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

### Create the repository

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

1. In Azure DevOps, open **Repos > Files**, open the repository selector and select **Import repository**.
2. Enter `https://github.com/adobe/aem-boilerplate.git` and a short lower-case name, then select **Import**.
3. Delete the template maintenance files. See [Create the repository](../c-build-and-publish/ci-cd/azure-devops.md#1-create-the-repository).

</TabItem>
<TabItem value="github" label="GitHub">

1. Sign in to GitHub and open [`adobe/aem-boilerplate`](https://github.com/adobe/aem-boilerplate).
2. Select **Use this template**, then **Create a new repository**.
3. Choose the owner, enter a short lower-case name, and create it.
4. Open the **Actions** tab and wait until the clean-up workflow has a green tick.

</TabItem>
</Tabs>

### Connect the code

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

Connect Azure Repos through Cloud Manager or a GitHub mirror. See [Connect Azure Repos to EDS](../c-build-and-publish/ci-cd/azure-devops.md#4-connect-azure-repos-to-eds).

</TabItem>
<TabItem value="github" label="GitHub">

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) and select **Configure**.
2. Choose the owner, then **Only select repositories**.
3. Select your new repository and save.

</TabItem>
</Tabs>

### Connect the content

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

**GitHub mirror:** open [da.live/start](https://da.live/start), sign in with an Adobe account and enter the address of the GitHub mirror.

**Cloud Manager:** set the site's content source to its Document Authoring folder with the tools at [tools.aem.live](https://tools.aem.live/). See [Connect the content source](../b-platform-setup/repo-link/connect-the-content-source.md).

Then, for both models:

1. Open the site in [da.live](https://da.live/), and open or create the page called `index`.
2. Edit the main heading.
3. Use the paper plane button, then **Preview**.

</TabItem>
<TabItem value="github" label="GitHub">

1. Open [da.live/start](https://da.live/start) and sign in with your Adobe account. This is Document Authoring, Adobe's browser-based editor.
2. Paste the full address of your GitHub repository and continue.
3. Select the demo content if a sample home page, navigation and footer are required.
4. Open the page called `index`.
5. Edit the main heading.
6. Use the paper plane button, then **Preview**.

</TabItem>
</Tabs>

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

Requires AEM as a Cloud Service, release 2026.4 or later. Some steps require an AEM administrator.

### Create the repository

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

1. In Azure DevOps, open **Repos > Files**, open the repository selector and select **Import repository**.
2. Enter `https://github.com/adobe-rnd/aem-boilerplate-xwalk.git` and a short lower-case name, then select **Import**.
3. Delete the template maintenance files. See [Create the repository](../c-build-and-publish/ci-cd/azure-devops.md#1-create-the-repository).

</TabItem>
<TabItem value="github" label="GitHub">

1. Sign in to GitHub and open [`adobe-rnd/aem-boilerplate-xwalk`](https://github.com/adobe-rnd/aem-boilerplate-xwalk).
2. Select **Use this template**, then **Create a new repository**.
3. Choose the owner, enter a short lower-case name, and create it.
4. Open the **Actions** tab and wait until the clean-up workflow has a green tick.

</TabItem>
</Tabs>

### Configure the AEM content source

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

**GitHub mirror:** update `fstab.yaml` as shown on the GitHub tab, and merge the change to `main` before installing AEM Code Sync on the mirror.

**Cloud Manager:** set the content source in the site configuration with the tools at [tools.aem.live](https://tools.aem.live/):

| Field | Value |
|---|---|
| URL | `https://<aem-author>/bin/franklin.delivery/<owner>/<repo>/main` |
| Type | `markup` |
| Suffix | `.html` |

`<aem-author>` has the format `author-p12345-e67890.adobeaemcloud.com`.

</TabItem>
<TabItem value="github" label="GitHub">

Complete this step **before** connecting the code.

1. In your repository on GitHub, open `fstab.yaml` and select the pencil icon to edit it.
2. Change the `url` line to your own AEM author address, owner and repository:

   ```yaml title="fstab.yaml"
   mountpoints:
     /:
       url: "https://<aem-author>/bin/franklin.delivery/<owner>/<repo>/main"
       type: "markup"
       suffix: ".html"
   ```

   `<aem-author>` looks like `author-p12345-e67890.adobeaemcloud.com`. It is shown in the browser address bar of the AEM author environment.

3. Commit the change to `main`.

</TabItem>
</Tabs>

### Connect the code

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

Connect Azure Repos through Cloud Manager or a GitHub mirror. See [Connect Azure Repos to EDS](../c-build-and-publish/ci-cd/azure-devops.md#4-connect-azure-repos-to-eds).

Confirm that a site administrator is assigned before continuing.

</TabItem>
<TabItem value="github" label="GitHub">

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) and select **Configure**.
2. Choose the owner, then **Only select repositories**.
3. Select your new repository and save.
4. On the setup page, check that the content source address is yours, add yourself as an administrator, and save.

</TabItem>
</Tabs>

### Create the site in AEM

1. Download the site template linked from Adobe's guide, [Set up AEM Sites as a content source](https://www.aem.live/developer/ue-tutorial).
2. In AEM, open **Sites**, then select **Create**, then **Site from template**.
3. Select **Import** and choose the template file. The import is required once.
4. Select the template and continue.
5. Enter a site title, a site name and the GitHub address of the repository or mirror, then select **Create**.

Where Cloud Manager is used without a GitHub repository, confirm with the AEM administrator that the **Edge Delivery Services Configuration** in AEM contains the EDS organisation and site names.

### Authorise AEM to publish to EDS

AEM publishes through a technical account, which requires permission on the site.

1. In AEM, open **Tools**, **Cloud Services**, then **Edge Delivery Services Configuration**.
2. Select your site's configuration and open **Properties**.
3. On the **Authentication** tab, copy the technical account ID. It ends in `@techacct.adobe.com`.
4. Open the user admin tool at [tools.aem.live](https://tools.aem.live/) and select your site.
5. Check that **your own email address is listed as Admin**. If it is not, add it first to avoid losing administrative access.
6. Add the technical account ID with the **Config Admin** role.

### Preview a page

1. In AEM Sites, select your site's `index` page and choose **Edit**. Universal Editor opens.
2. Edit the main heading.
3. Select **Publish** and choose **Preview** as the destination.

</TabItem>
</Tabs>

## Verification

Open the preview URL:

```text
https://main--<repo>--<owner>.aem.page/
```

The page displays the edited heading with fonts and colours applied.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Page not found (404) | Preview the `index` page again, then check both names in the address. |
| Unstyled text | The code has not synchronised. **GitHub:** correct the AEM Code Sync access, then push a commit. **Azure DevOps:** see [Troubleshooting](../c-build-and-publish/ci-cd/azure-devops.md#troubleshooting). |
| Adobe sample content is displayed | Universal Editor path: the address in the configuration is still Adobe's. See [Connect the content source](../b-platform-setup/repo-link/connect-the-content-source.md). |
| AEM says publishing failed or permission is missing | Compare the technical account ID in AEM with the one in the user admin tool. |

Related sections: [Code repository](../b-platform-setup/code-repository/index.md) and [Repo link](../b-platform-setup/repo-link/index.md).
