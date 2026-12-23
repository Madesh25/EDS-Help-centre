---
title: Create the repository
sidebar_position: 1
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

- The authoring approach is agreed. See [Choose an authoring approach](../../a-foundation/solution-overview/authoring-approach.md).
- You have permission to create repositories in the Azure DevOps project or GitHub organisation.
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

3. Enter the repository name and select **Import**.
4. Clone the repository:

   ```bash
   git clone https://dev.azure.com/<organisation>/<project>/_git/<repo>
   cd <repo>
   npm install
   ```

5. Remove the template maintenance files, as listed in [CI/CD with Azure DevOps](../../c-build-and-publish/ci-cd/azure-devops.md#1-create-the-repository). GitHub removes them automatically, but Azure DevOps does not.

</TabItem>
<TabItem value="github" label="GitHub">

1. Open the boilerplate on GitHub and sign in.
2. Select **Use this template**, then **Create a new repository**.
3. Choose your organisation as the owner and enter the repository name.
4. Create the repository.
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

Connect the repository to EDS:

- **Azure DevOps:** [Connect Azure Repos to EDS](../../c-build-and-publish/ci-cd/azure-devops.md#4-connect-azure-repos-to-eds)
- **GitHub:** [Repo link](../repo-link/index.md)
