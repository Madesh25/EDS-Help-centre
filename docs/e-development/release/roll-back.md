---
title: Roll back a change
sidebar_position: 3
description: Reversal of code, content and shared fragments on the live site.
tags: [Rollback, Release, Pull request, Fragments]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A rollback returns the live site to its last known good state. Where visitors are affected, roll back before investigating the cause.

## Identify the cause

<Figure caption="Reverse only the part that is at fault.">

![If the code is wrong, revert the pull request and merge the revert. If one page is wrong, restore an earlier version and publish it. If shared content such as the header or footer is wrong, restore the fragment and publish it.](./img/rollback-choice.svg)

</Figure>

The scope of the fault indicates its source:

- **Every page with the same block is affected:** likely a code fault.
- **One page is affected and others with the same block are not:** likely a content fault.
- **The header, footer or a repeated promotion is affected:** likely a shared fragment.

Compare the start time of the fault with the release note.

:::warning[Rollback order]
If content already uses the code you are about to remove, take that content off the page and publish it first. Then roll back the code. If the code is breaking the whole page or site, roll back the code immediately.
:::

## Roll back code

You need write access to the repository.

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

1. In Azure DevOps, open the completed pull request that caused the problem.
2. Select **Revert**. Azure DevOps creates a branch that reverses the change.
3. Create a pull request from the revert branch, and describe the fault.
4. Wait for build validation and obtain an approval.
5. Complete the pull request. The previous code is synchronised to EDS.

</TabItem>
<TabItem value="github" label="GitHub">

1. On GitHub, open the merged pull request that caused the problem.
2. Select **Revert**, near the bottom of the page. GitHub prepares a new pull request that undoes the change.
3. Create it, and describe the fault.
4. Wait for the `build` check and get a quick approval.
5. Merge it. AEM Code Sync sends the earlier code to EDS within minutes.

</TabItem>
</Tabs>

### If there is no Revert button

The pull request may have been merged from the command line, or you may not have write access. With write access, revert the change from the command line:

1. Update your copy and create a branch:

   ```bash
   git checkout main
   ```

   ```bash
   git pull
   ```

   ```bash
   git checkout -b hotfix-undo-change
   ```

2. Find the commit to undo, and copy its hash:

   ```bash
   git log --oneline -10
   ```

3. Undo it:

   ```bash
   git revert <commit>
   ```

   If Git says the commit is a merge, use this instead:

   ```bash
   git revert -m 1 <commit>
   ```

   If a text editor opens, save and close it to accept the message.

4. Push the branch, then open a pull request as usual:

   ```bash
   git push -u origin hotfix-undo-change
   ```

Never force-push to `main` or delete its history. A revert preserves the audit trail.

## Roll back content

Choose one:

- **Fix it.** For a small mistake, correct the page, preview it and publish it.
- **Restore an earlier version.** Use this for extensive changes:

  1. Open the page where it is written.
  2. Open its version history. In Document Authoring, this is the **Versions** view in the tools panel. Google Docs, Word, SharePoint and AEM each have their own.
  3. Choose the last good version and restore it. This replaces the current content, so copy anything you want to keep first.
  4. Preview the page and check it.
  5. Publish it. **Restoring alone does not change the live site.**

- **Unpublish the page.** Use this when the page should not be public at all. Visitors will then see "page not found", so consider a redirect. See [Unpublish or delete a page](../../f-content/publishing/unpublish-a-page.md).

## Roll back a shared fragment

1. Restore or fix the fragment, such as `nav` or `footer`.
2. Preview the fragment, then check a page that uses it.
3. Publish the fragment. Every page that uses it updates, and you do not need to publish those pages again.

## Verification

- [ ] The problem is gone on `https://main--<repo>--<owner>.aem.live/`.
- [ ] The problem is gone on the production domain, in a private browser window.
- [ ] Other pages that use the same block or fragment still work.
- [ ] The team knows the site was rolled back, and the release note says so.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The revert has conflicts | Later changes touched the same lines. Revert those first, newest first, or make a small fix instead. |
| The old code is back on `.aem.live` but not on your domain | Clear your CDN's cache for those addresses, then check push invalidation. |
| The page still shows the wrong content | It was restored or previewed, but not published. |
| The problem is still there after the rollback | The reverted change is not the cause. Check what else was released or published around the same time, including tags in your tag manager. |

## After the rollback

1. Find the cause, and write it in the ticket.
2. Create a new branch from `main`.
3. Bring the original change back by reverting the revert. Merging the old branch again may bring back nothing, because Git can treat its commits as already merged:

   ```bash
   git revert <revert-commit>
   ```

   If Git says that commit is a merge, add `-m 1`, as above.

4. Add the fix, test it on the branch address and release it again.
