---
title: Roll back a change
sidebar_position: 3
description: Undo a code or content change quickly when something goes wrong on the live site.
tags: [Rollback, Release, Pull request, Fragments]
---

To roll back is to return the live site to its last good state. Do this first when visitors are affected, and look for the cause afterwards.

## Decide what to undo

<Figure caption="Undo only the part that is at fault.">

![If the code is wrong, revert the pull request and merge the revert. If one page is wrong, restore an earlier version and publish it. If shared content such as the header or footer is wrong, restore the fragment and publish it.](./img/rollback-choice.svg)

</Figure>

Not sure which it is? Look at how far the problem spreads:

- **Every page with the same block is wrong:** probably the code.
- **One page is wrong and others with the same block are fine:** probably that page's content.
- **The header, footer or a repeated promotion is wrong:** probably a shared fragment.

Then compare the time it started with your release note.

:::warning[Undo in reverse order]
If content already uses the code you are about to remove, take that content off the page and publish it first. Then roll back the code. If the code is breaking the whole page or site, roll back the code straight away.
:::

## Roll back code

You need write access to the repository.

1. On GitHub, open the merged pull request that caused the problem.
2. Select **Revert**, near the bottom of the page. GitHub prepares a new pull request that undoes the change.
3. Create it, and say what went wrong in the description.
4. Wait for the `build` check and get a quick approval.
5. Merge it. AEM Code Sync sends the earlier code to EDS within minutes.

### If there is no Revert button

The pull request may have been merged outside GitHub, or you may not have write access. With write access, you can do it yourself:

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

2. Find the commit to undo, and copy the code at the start of its line:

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

Never force-push to `main` or delete its history. A revert keeps a record of what happened.

## Roll back content

Choose one:

- **Fix it.** For a small mistake, correct the page, preview it and publish it.
- **Restore an earlier version.** Use this when a lot has changed:

  1. Open the page where it is written.
  2. Open its version history. In Document Authoring, this is the **Versions** view in the tools panel. Google Docs, Word, SharePoint and AEM each have their own.
  3. Choose the last good version and restore it. This replaces the current content, so copy anything you want to keep first.
  4. Preview the page and check it.
  5. Publish it. **Restoring alone doesn't change the live site.**

- **Unpublish the page.** Use this when the page should not be public at all. Visitors will then see "page not found", so consider a redirect. See [Unpublish or delete a page](../publishing/unpublish-a-page.md).

## Roll back a shared fragment

A fragment appears on many pages, so check it carefully.

1. Restore or fix the fragment, such as `nav` or `footer`.
2. Preview the fragment, then check a page that uses it.
3. Publish the fragment. Every page that uses it updates, and you don't need to publish those pages again.

## Check it worked

- [ ] The problem is gone on `https://main--<repo>--<owner>.aem.live/`.
- [ ] The problem is gone on your own domain, in a private browser window.
- [ ] Other pages that use the same block or fragment still work.
- [ ] The team knows the site was rolled back, and the release note says so.

## If something is wrong

| What you see | What to do |
|---|---|
| The revert has conflicts | Later changes touched the same lines. Revert those first, newest first, or make a small fix instead. |
| The old code is back on `.aem.live` but not on your domain | Clear your CDN's cache for those addresses, then check push invalidation. |
| The page still shows the wrong content | It was restored or previewed, but not published. |
| The problem is still there after the rollback | That change wasn't the cause. Check what else was released or published around the same time, including tags in your tag manager. |

## After the rollback

1. Find the cause, and write it in the ticket.
2. Create a new branch from `main`.
3. Bring the original change back by reverting the revert. Merging the old branch again may bring back nothing, because Git can treat its commits as already merged:

   ```bash
   git revert <revert-commit>
   ```

   If Git says that commit is a merge, add `-m 1`, as above.

4. Add the fix, test it on the branch address and release it again.
