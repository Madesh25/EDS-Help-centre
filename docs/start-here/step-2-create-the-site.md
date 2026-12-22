---
title: "Step 2: Create the site"
sidebar_position: 3
description: Create the repository, connect the content and see a working page on the web.
toc_max_heading_level: 2
tags: [Getting started, Repository, AEM Code Sync, Content source]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Result:** a page of your own at `https://main--<repo>--<owner>.aem.page`.

Write down two names as you go. You will need them many times:

- `<owner>`: your GitHub organisation or user name
- `<repo>`: the name you give the repository, such as `my-first-site`

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

### Create the repository

1. Sign in to GitHub and open [`adobe/aem-boilerplate`](https://github.com/adobe/aem-boilerplate).
2. Select **Use this template**, then **Create a new repository**.
3. Choose the owner, enter a short lower-case name, and create it.
4. Open the **Actions** tab and wait until the clean-up workflow has a green tick.

### Connect the code

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) and select **Configure**.
2. Choose the owner, then **Only select repositories**.
3. Select your new repository and save.

### Connect the content

1. Open [da.live/start](https://da.live/start) and sign in with your Adobe account. This is Document Authoring, Adobe's browser-based editor.
2. Paste the full address of your GitHub repository and continue.
3. If you are offered demo content, choose it. It gives you a home page, navigation and footer to learn from.
4. Open the page called `index`.
5. Change the main heading to something of your own.
6. Use the paper plane button, then **Preview**.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

You need AEM as a Cloud Service, on release 2026.4 or newer, and an AEM administrator for some steps.

### Create the repository

1. Sign in to GitHub and open [`adobe-rnd/aem-boilerplate-xwalk`](https://github.com/adobe-rnd/aem-boilerplate-xwalk).
2. Select **Use this template**, then **Create a new repository**.
3. Choose the owner, enter a short lower-case name, and create it.
4. Open the **Actions** tab and wait until the clean-up workflow has a green tick.

### Point it at your AEM

Do this **before** you connect the code.

1. In your repository on GitHub, open `fstab.yaml` and select the pencil icon to edit it.
2. Change the `url` line to your own AEM author address, owner and repository:

   ```yaml title="fstab.yaml"
   mountpoints:
     /:
       url: "https://<aem-author>/bin/franklin.delivery/<owner>/<repo>/main"
       type: "markup"
       suffix: ".html"
   ```

   `<aem-author>` looks like `author-p12345-e67890.adobeaemcloud.com`. Copy it from the address bar when you are signed in to AEM.

3. Commit the change to `main`.

### Connect the code

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) and select **Configure**.
2. Choose the owner, then **Only select repositories**.
3. Select your new repository and save.
4. On the setup page, check that the content source address is yours, add yourself as an administrator, and save.

### Create the site in AEM

1. Download the site template linked from Adobe's guide, [Set up AEM Sites as a content source](https://www.aem.live/developer/ue-tutorial).
2. In AEM, open **Sites**, then select **Create**, then **Site from template**.
3. Select **Import** and choose the template file. You only need to import it once.
4. Select the template and continue.
5. Enter a site title, a site name and your repository's GitHub address, then select **Create**.

### Let AEM publish to EDS

AEM uses a technical account to send pages to EDS. It needs permission first.

1. In AEM, open **Tools**, **Cloud Services**, then **Edge Delivery Services Configuration**.
2. Select your site's configuration and open **Properties**.
3. On the **Authentication** tab, copy the technical account ID. It ends in `@techacct.adobe.com`.
4. Open the user admin tool at [tools.aem.live](https://tools.aem.live/) and select your site.
5. Check that **your own email address is listed as Admin**. If it isn't, add it before you do anything else, or you could lock yourself out.
6. Add the technical account ID with the **Config Admin** role.

### Preview a page

1. In AEM Sites, select your site's `index` page and choose **Edit**. Universal Editor opens.
2. Change the main heading to something of your own.
3. Select **Publish** and choose **Preview** as the destination.

</TabItem>
</Tabs>

## Check it worked

Open this address with your own names in it:

```text
https://main--<repo>--<owner>.aem.page/
```

You should see your heading, with fonts and colours applied.

## If something is wrong

| What you see | What to do |
|---|---|
| Page not found (404) | Preview the `index` page again, then check both names in the address. |
| Text, but no design | AEM Code Sync can't see the repository. Check its settings in GitHub, then push a small change. |
| Adobe's sample page instead of yours | Universal Editor path: the address in the configuration is still Adobe's. See [Connect the content source](../b-platform-setup/repo-link/connect-the-content-source.md). |
| AEM says publishing failed or permission is missing | Compare the technical account ID in AEM with the one in the user admin tool. |

More detail: [Code repository](../b-platform-setup/code-repository/index.md) and [Repo link](../b-platform-setup/repo-link/index.md).
