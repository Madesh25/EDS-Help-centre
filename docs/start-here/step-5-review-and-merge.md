---
title: "Step 5: Review and merge"
sidebar_position: 6
description: Push your branch, check it on the web, and merge it through a pull request.
tags: [Getting started, Pull request, Branches]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Result:** the notice block is on `main`, reviewed by someone else.

## Save and push your work

1. Choose the files to include:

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

2. Commit them with a clear message:

   ```bash
   git commit -m "feat(notice): add notice block"
   ```

3. Push the branch:

   ```bash
   git push -u origin notice-block
   ```

## Check your branch on the web

Your branch now has its own address. Open the block's stylesheet to confirm the code arrived:

```text
https://notice-block--<repo>--<owner>.aem.page/blocks/notice/notice.css
```

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

Now test it with a real page:

1. In Document Authoring, create a page called `notice-test`.
2. Add a table with one column and two rows. Type **Notice** in the first row and a message in the second.
3. Preview the page.
4. Open `https://notice-block--<repo>--<owner>.aem.page/notice-test`. Your message appears in the green box.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

Authors can't add the new block until its fields are on `main`. For this first review, take a screenshot of `http://localhost:3000/drafts/notice` and add it to the pull request.

</TabItem>
</Tabs>

## Open a pull request

1. Open your repository on GitHub and select **Compare & pull request**.
2. Say what changed and why.
3. Add the address of a page that shows the change, or your screenshot.
4. Create the pull request and wait for the checks. They run the same linting as `npm run lint`.
5. Ask a colleague to review it. If you are learning alone, review your own changes in the **Files changed** tab.
6. Select **Merge pull request**, then **Delete branch**.

:::warning[Merging releases your code]
Everything on `main` is live code. That is why nobody should merge without a review.
:::

## Update your computer

```bash
git checkout main
```

```bash
git pull
```

## If something is wrong

| What you see | What to do |
|---|---|
| The branch address doesn't open | Check that you pushed the branch, and that all three names in the address are right. |
| The build check fails | Open the check to read the message, run `npm run lint` locally, fix the problem and push again. |
| GitHub won't let you merge | Your team needs an approval first. See [Protect main](../b-platform-setup/code-repository/branches.md#protect-main). |
