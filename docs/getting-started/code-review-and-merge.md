---
title: "5. Code review and merge"
sidebar_position: 6
description: Branch validation, pull request and merge to main.
tags: [Getting started, Pull request, Branches]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** the notice block is reviewed, approved and merged to `main`.

## Commit and push

1. Stage the files:

   <Tabs groupId="authoring">
   <TabItem value="documents" label="Document-based" default>

   ```bash
   git add blocks/notice .gitignore
   ```

   </TabItem>
   <TabItem value="universal-editor" label="Universal Editor">

   ```bash
   git add blocks/notice .gitignore models component-definition.json component-models.json component-filters.json
   ```

   </TabItem>
   </Tabs>

2. Commit the change:

   ```bash
   git commit -m "feat(notice): add notice block"
   ```

3. Push the branch:

   ```bash
   git push -u origin notice-block
   ```

## Validate the branch preview

Each branch has a dedicated preview URL. Open the block stylesheet to confirm that the code has synchronised:

```text
https://notice-block--<repo>--<owner>.aem.page/blocks/notice/notice.css
```

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

Test the block with authored content:

1. In Document Authoring, create a page called `notice-test`.
2. Add a table with one column and two rows. Type **Notice** in the first row and a message in the second.
3. Preview the page.
4. Open `https://notice-block--<repo>--<owner>.aem.page/notice-test`. The message is displayed in the notice style.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

The block is not available to authors until its field definitions are on `main`. For the initial review, attach a screenshot of `http://localhost:3000/drafts/notice` to the pull request.

</TabItem>
</Tabs>

## Open a pull request

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

1. In Azure DevOps, open **Repos > Pull requests** and select **New pull request**.
2. Select the `notice-block` branch as the source and `main` as the target.
3. Describe the change, and include a preview URL that demonstrates it, or the screenshot.
4. Assign a reviewer and create the pull request.
5. Wait for build validation to succeed.
6. After approval, select **Complete**, then select the option to delete the source branch.

</TabItem>
<TabItem value="github" label="GitHub">

1. In the GitHub repository, select **Compare & pull request**.
2. Describe the change and its purpose.
3. Include a preview URL that demonstrates the change, or the screenshot.
4. Create the pull request and wait for the automated checks to pass.
5. Assign a reviewer.
6. After approval, select **Merge pull request**, then **Delete branch**.

</TabItem>
</Tabs>

:::warning[Merging releases your code]
All code on `main` is live. Every merge requires a completed review.
:::

## Update the local repository

```bash
git checkout main
```

```bash
git pull
```

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The branch address does not open | Confirm that the branch was pushed, and that the branch, repository and owner in the URL are correct. |
| The build check fails | Review the check output, run `npm run lint` locally, correct the errors and push again. |
| The merge is blocked | An approval or status check is outstanding. On GitHub, see [Protect main](../b-platform-setup/code-repository/branches.md#protect-main). In Azure DevOps, see [Configure branch policies](../c-build-and-publish/ci-cd/azure-devops.md#3-configure-branch-policies). |
