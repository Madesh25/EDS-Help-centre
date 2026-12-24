---
title: Create the repository
sidebar_position: 3
description: Boilerplate selection and repository creation.
tags: [Repository, Boilerplate]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

All projects start from an Adobe boilerplate, which includes the core library, a set of common blocks and the linting setup.

<Figure caption="The five steps, from boilerplate to a local working copy.">

![Choose the boilerplate, create the repository, remove the template files, clone and install, then check that linting passes](./img/create-steps.svg)

</Figure>

## Prerequisites

- The authoring approach is agreed. See [Choose an authoring approach](../../b-aem/authoring-setup/authoring-approach.md).
- You have permission to create repositories in the Azure DevOps project or GitHub organisation. See [Platform accounts](./platform-accounts.md).
- Git and Node.js are installed. See [Development environment](./development-environment.md).
- The repository name is agreed. Use a short name with lower-case letters, digits and hyphens, because it forms part of every preview URL.

## Choose the boilerplate

| Authoring approach | Boilerplate |
|---|---|
| Document-based (Document Authoring, Google Docs, Word or SharePoint) | [`adobe/aem-boilerplate`](https://github.com/adobe/aem-boilerplate) |
| Universal Editor (AEM Sites as a Cloud Service) | [`adobe-rnd/aem-boilerplate-xwalk`](https://github.com/adobe-rnd/aem-boilerplate-xwalk) |

:::warning[Boilerplate selection]
The boilerplates use different files and content models. Changing the boilerplate later requires blocks to be reworked.
:::

## Procedure

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

1. In Azure DevOps, open **Repos > Files**, open the repository selector and select **Import repository**.
2. Enter the clone URL of the boilerplate:

   | Boilerplate | Clone URL |
   |---|---|
   | Document-based | `https://github.com/adobe/aem-boilerplate.git` |
   | Universal Editor | `https://github.com/adobe-rnd/aem-boilerplate-xwalk.git` |

3. Enter the repository name and select **Import**. Authentication is not required, because the boilerplate is public.

   <Figure caption="In a new project, the empty repository also has an Import button. Source: Microsoft.">

   ![The Files page of an empty repository in Azure Repos, with the Import a Git repository panel open and a field for the clone URL](./img/azure-import-repository.png)

   </Figure>

4. Clone the repository:

   ```bash
   git clone https://dev.azure.com/<organisation>/<project>/_git/<repo>
   cd <repo>
   npm install
   ```

5. Remove the template maintenance files, as listed in [CI/CD with Azure DevOps](../ci-cd/azure-devops.md#1-create-the-repository). GitHub removes them automatically, but Azure DevOps does not.

</TabItem>
<TabItem value="github" label="GitHub">

1. Open the boilerplate on GitHub and sign in.
2. Select **Use this template**, then **Create a new repository**.

   <Figure caption="Use this template appears after you sign in. Source: GitHub Docs, CC BY 4.0, cropped.">

   ![The Use this template button on GitHub, with its menu open and the option Create a new repository](./img/github-use-template.png)

   </Figure>

3. Choose your organisation as the owner and enter the repository name.

   <Figure caption="Owner and repository name. Source: GitHub Docs, CC BY 4.0.">

   ![The owner menu and the repository name field on GitHub, with a message that the name is available](./img/github-repository-name.png)

   </Figure>

4. Select **Private**, unless the code may be public, then create the repository.
5. Open the **Actions** tab and wait for the clean-up workflow to finish. It removes template files and sets the repository name.
6. Clone the repository:

   ```bash
   git clone https://github.com/<owner>/<repo>.git
   cd <repo>
   npm install
   ```

<Figure caption="The document-based boilerplate on GitHub. Use this template appears after you sign in.">

![The aem-boilerplate repository page on GitHub, marked as a public template](./img/boilerplate-repository.png)

</Figure>

</TabItem>
</Tabs>

## Verification

- The repository has `blocks`, `scripts` and `styles` folders.
- `npm run lint` finishes without errors.

## Next step

[Repository layout](./repository-layout.md)
