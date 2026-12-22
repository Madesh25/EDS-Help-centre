---
title: Review and merge
sidebar_position: 1
description: Open a pull request that is easy to review, check it properly and merge it.
tags: [Pull request, Release, Linting]
---

Merging to `main` changes the live site, so this review is the last check before visitors see your code.

<Figure caption="From a feature branch to production.">

![Flow from a feature branch, through git push, branch preview and pull request, to main and then production](../../b-platform-setup/code-repository/img/branch-flow.png)

</Figure>

## Developer: open the pull request

1. Check your code, and fix every issue it reports:

   ```bash
   npm run lint
   ```

2. Commit your changes and push the branch.
3. Preview a page that shows the change, then open it at your branch's address:

   ```text
   https://<branch>--<repo>--<owner>.aem.page/<page>
   ```

4. On GitHub, open a pull request to `main`. Include:
   - what changed and why
   - the story or ticket
   - screenshots at mobile and desktop size
   - **two addresses for the same page**: `main` for before, and your branch for after
   - anything authors must do once it is merged

5. Wait for the automatic checks. The `build` check runs the same linting as step 1. A performance check is worth adding too.
6. Ask someone else to review it.

Keep each pull request to one change. A small one is quicker to review and easier to undo.

## Reviewer: check the change

1. Read the description, then the code in the **Files changed** tab.
2. Open the before and after addresses side by side.
3. Test at mobile, tablet and desktop widths, and with the keyboard only.
4. Open an **existing** page that uses the same block, on the branch address. It should still work.
5. Press `F12` and look for red errors in the console.
6. Work through this checklist:

   - [ ] CSS selectors start with the block's name.
   - [ ] Styles use the design tokens and the agreed breakpoints, mobile first.
   - [ ] Existing pages still work without being edited.
   - [ ] `scripts/aem.js` and generated files, such as `component-models.json`, are not edited by hand.
   - [ ] Markup is accessible: sensible headings, labels, alt text and visible focus.
   - [ ] There are no passwords, keys or private addresses in the code.
   - [ ] Images are optimised and there are no heavy new libraries.
   - [ ] Tracking works for anything new that people can click.

7. Choose **Approve** or **Request changes**. If you request changes, say what must change and why.

## Merge

1. Check that the build has passed, the pull request is approved and there are no conflicts.
2. Confirm the release is approved and that someone is free to watch the live site.
3. Select **Merge pull request**. If your team keeps one commit per change, use **Squash and merge**.
4. Delete the branch.

Your code is now on its way to the live site.

## Check it worked

The pull request shows **Merged**, and the change is in the **Code** tab on `main`. Next, [check the live site](./release-a-change.md#check-the-live-site).

## If something is wrong

| What you see | What to do |
|---|---|
| The `build` check fails | Open the check and read the message. Run `npm run lint` locally, fix it and push again. |
| There are conflicts | Update your branch from `main`, fix the conflicts, then test again. |
| Conflicts in the `component-*.json` files | Fix the files in `models/` and `blocks/` first, then run `npm run build:json` to create them again. |
| The branch address doesn't show the change | Check the connection for AEM Code Sync, and that the page has been previewed. See [Check the connection](../../b-platform-setup/repo-link/check-the-connection.md). |
| The merge button is disabled | An approval or a check is missing. Don't bypass the rule. |

## Next step

[Release a change](./release-a-change.md)
