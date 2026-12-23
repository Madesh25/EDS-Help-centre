---
title: Create the repository
sidebar_position: 1
description: Boilerplate selection and repository creation.
tags: [Repository, Boilerplate]
---

All projects start from an Adobe boilerplate, which includes the core library, a set of common blocks and the linting setup.

<Figure caption="The five steps, from boilerplate to a local working copy.">

![Choose the boilerplate, use the template, wait for the clean-up workflow, clone and install, then check that linting passes](./img/create-steps.svg)

</Figure>

## Prerequisites

- The authoring approach is agreed. See [Choose an authoring approach](../../a-foundation/solution-overview/authoring-approach.md).
- You have permission to create repositories in the GitHub organisation.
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

These steps apply to GitHub. For Azure Repos, see [CI/CD with Azure DevOps](../../c-build-and-publish/ci-cd/azure-devops.md).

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

## Verification

- The repository has `blocks`, `scripts` and `styles` folders.
- `npm run lint` finishes without errors.

## Next step

Connect the repository to EDS. See [Repo link](../repo-link/index.md).
