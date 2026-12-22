---
title: Release a change
sidebar_position: 2
description: Put code and content live in the right order, check the result and record it.
tags: [Release, Publish, Core Web Vitals]
---

Use these steps for every change after the first launch.

## Make the code safe for existing pages

When you merge, every published page gets the new code at once. Nobody has republished those pages, so the new code must also work with the old content. This is called being **backward compatible**.

| You want to | Do it this way |
|---|---|
| Add a new block | Merge the code, then let authors use it |
| Add a field to a block | Make it optional, and make the block work when it is empty |
| Change what a block's rows or fields mean | Support the old and new versions together until every page is updated |
| Rename a block or variant | Add the new name, update the pages, then remove the old name |
| Remove a block | Remove it from every page and publish them, then delete the code |

## Release the code, then the content

1. Merge the pull request, as described in [Review and merge](./review-and-merge.md).
2. Wait a few minutes, then check the live site using the steps below.
3. Ask the author to add the content that uses the new code, and preview it.
4. Check the preview at `https://main--<repo>--<owner>.aem.page/<page>`.
5. Publish the content, including any fragment or sheet it needs.
6. Check the live site again.

:::warning[Don't publish the content first]
Until the code is live, visitors would see an unfinished block.
:::

## Check the live site

1. Open `https://main--<repo>--<owner>.aem.live/<page>`. Refresh with `Ctrl + F5`, or `Cmd + Shift + R` on a Mac.
2. Open the same page on your own domain.
3. On your own domain, check:

   - [ ] The change is there, on a phone and on a computer.
   - [ ] The home page, header and footer still work.
   - [ ] Two or three other pages that use the changed block still work.
   - [ ] Forms can be sent, if the change could affect them.
   - [ ] Analytics still receives events.
   - [ ] There are no red errors in the browser's console.

4. Over the next few days, watch Core Web Vitals, page-not-found reports and analytics.

If a check fails and visitors are affected, [roll back](./roll-back.md) first and find the cause afterwards.

## Write a release note

Keep one short note for each release, somewhere the whole team can read. Copy this template:

```text
Date and time:
What changed:
Pull requests:
Pages published:
Approved by:
Checked by:
How to undo it:
```

## If something is wrong

| What you see | What to do |
|---|---|
| The change is on `.aem.live` but not on your domain | Your CDN still has the old copy. Check that push invalidation is set up, then clear the CDN's cache for that address. |
| The change is on neither | Check that the pull request was merged into `main`, and that AEM Code Sync still has access to the repository. |
| The new block shows as plain text | The code isn't live, or the block's name doesn't match its folder. |
| Older pages look wrong | The change isn't backward compatible. Roll back the code. |
| The page is right on preview but old on live | It was previewed but not published. |

## Next step

[Roll back a change](./roll-back.md)
