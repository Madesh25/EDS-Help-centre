---
title: Review and merge
sidebar_position: 1
description: Pull request requirements, review checklist and merge procedure.
tags: [Pull request, Release, Linting]
---

Merging to `main` releases code to the live site. Code review is the final control before release.

<Figure caption="From a feature branch to production.">

![Flow from a feature branch, through git push, branch preview and pull request, to main and then production](../../c-azure-devops-and-github/code-repository/img/branch-flow.png)

</Figure>

## Developer: open the pull request

1. Check your code, and fix every issue it reports:

   ```bash
   npm run lint
   ```

2. Commit your changes and push the branch:

   ```bash
   git add <files>
   git commit -m "feat(<block>): describe the change"
   git push -u origin <branch>
   ```

3. Preview a page that shows the change, then open it at your branch's address:

   ```text
   https://<branch>--<repo>--<owner>.aem.page/<page>
   ```

4. Open a pull request to `main`:
   - **Azure DevOps:** open **Repos > Pull requests** and select **New pull request**. Select your branch as the source and `main` as the target.
   - **GitHub:** open the repository and select **Compare & pull request**.
5. In the description, include:
   - what changed and why
   - the story or ticket
   - screenshots at mobile and desktop size
   - **two addresses for the same page**: `main` for before, and your branch for after
   - anything authors must do once it is merged

6. Wait for the automatic checks. The CI pipeline runs the same linting as step 1. See [Quality gates](../../c-azure-devops-and-github/ci-cd/quality-gates.md) for additional checks.
7. Assign a reviewer.

Limit each pull request to one change to simplify review and rollback.

## Reviewer: check the change

1. Read the description, then the code in the **Files** tab (Azure DevOps) or **Files changed** tab (GitHub).
2. Open the before and after addresses side by side.
3. Test at mobile, tablet and desktop widths, and with the keyboard only.
4. Open an **existing** page that uses the same block, on the branch address. It should still work.
5. Check the browser console for errors.
6. Complete the following checklist:

   - [ ] CSS selectors start with the block's name.
   - [ ] Styles use the design tokens and the agreed breakpoints, mobile first.
   - [ ] Existing pages still work without being edited.
   - [ ] `scripts/aem.js` and generated files, such as `component-models.json`, are not edited by hand.
   - [ ] Markup is accessible: sensible headings, labels, alt text and visible focus.
   - [ ] There are no passwords, keys or private addresses in the code.
   - [ ] Images are optimised and there are no heavy new libraries.
   - [ ] Tracking is implemented for new interactive elements.

7. Submit the review. State the required changes and the reason for each.

   | Outcome | Azure DevOps | GitHub |
   |---|---|---|
   | Accepted | **Approve** | **Approve** |
   | Changes required | **Wait for author** or **Reject** | **Request changes** |

## Merge

1. Check that the build has passed, the pull request is approved and there are no conflicts.
2. Confirm the release is approved and that an owner is available to monitor the live site.
3. Merge the pull request:
   - **Azure DevOps:** select **Complete**, choose **Squash commit** where the project keeps one commit per change, and delete the source branch.
   - **GitHub:** select **Merge pull request**, or **Squash and merge** where the project keeps one commit per change. Then delete the branch.

## Verification

The pull request status is **Completed** (Azure DevOps) or **Merged** (GitHub), and the change is present on `main`. Next, [check the live site](./release-a-change.md#check-the-live-site).

Update your local copy before starting the next change:

```bash
git checkout main
```

```bash
git pull
```

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The CI check fails | Open the check and read the message. Run `npm run lint` locally, fix it and push again. |
| There are conflicts | Update your branch from `main`, fix the conflicts, then test again. |
| Conflicts in the `component-*.json` files | Fix the files in `models/` and `blocks/` first, then run `npm run build:json` to create them again. |
| The branch address does not show the change | Check that the code has synchronised to EDS, and that the page has been previewed. See [Verify the connection](../../d-eds-configuration/connect-the-site/check-the-connection.md). |
| The merge button is disabled | An approval or a check is missing. Do not bypass the rule. |

## Next step

[Release a change](./release-a-change.md)
