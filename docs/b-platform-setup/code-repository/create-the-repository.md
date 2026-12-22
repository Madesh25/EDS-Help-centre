---
title: Create the repository
sidebar_position: 1
description: Start from the Adobe boilerplate that matches your authoring approach.
tags: [Repository, Boilerplate]
---

Start every project from an Adobe boilerplate. It includes the core library, a set of common blocks and the linting setup.

<Figure caption="The five steps, from boilerplate to a working copy on your computer.">

![Choose the boilerplate, use the template, wait for the clean-up workflow, clone and install, then check that linting passes](./img/create-steps.svg)

</Figure>

## Before you start

- Decide how authors will work: documents or Universal Editor. See [Choose an authoring approach](../../a-foundation/solution-overview/authoring-approach.md).
- Make sure you can create repositories in your GitHub organisation.
- Choose a short repository name in lower-case letters, digits and hyphens. It becomes part of every preview URL.

## Choose the boilerplate

| Authoring approach | Boilerplate |
|---|---|
| Document-based (Document Authoring, Google Docs, Word or SharePoint) | [`adobe/aem-boilerplate`](https://github.com/adobe/aem-boilerplate) |
| Universal Editor (AEM Sites as a Cloud Service) | [`adobe-rnd/aem-boilerplate-xwalk`](https://github.com/adobe-rnd/aem-boilerplate-xwalk) |

:::warning[Choose carefully]
The two boilerplates have different files and content models. Moving from one to the other later means reworking your blocks.
:::

## Steps

1. Open the boilerplate on GitHub and sign in.
2. Select **Use this template**, then **Create a new repository**.
3. Choose your organisation as the owner and enter the repository name.
4. Create the repository.
5. Open the **Actions** tab and wait for the clean-up workflow to finish. It removes files you don't need and fills in your repository name.
6. Clone the repository to your computer:

   ```bash
   git clone https://github.com/<owner>/<repo>.git
   cd <repo>
   npm install
   ```

<Figure caption="The document-based boilerplate on GitHub. Use this template appears after you sign in.">

![The aem-boilerplate repository page on GitHub, marked as a public template](./img/boilerplate-repository.png)

</Figure>

## Check it worked

- The repository has `blocks`, `scripts` and `styles` folders.
- `npm run lint` finishes without errors.

## Next step

Connect the repository to EDS. See [Repo link](../repo-link/index.md).
