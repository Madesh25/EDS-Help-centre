---
title: Code and content lifecycles
sidebar_position: 1
description: Code promotion through environments, and content approval with separate maker and checker roles.
tags: [Architecture, Release, Publish, Environments]
---

Code and content follow two independent lifecycles. Code is promoted from one environment to the next. Routine content is not promoted. It is created, approved and published in production.

## Code lifecycle

<Figure caption="Code moves through the environments by pull request.">

![A feature branch is reviewed and merged to the dev branch for integration tests, promoted to the uat branch for business tests, then approved and merged to main, which is live. The three sites share one codebase, and each has its own content source, access rules and settings.](./img/code-lifecycle.svg)

</Figure>

| Step | Action | Approval |
|---|---|---|
| Feature → `dev` | The developer opens a pull request. | Code reviewer |
| `dev` → `uat` | The tech lead promotes a tested set of changes. | Tech lead |
| `uat` → `main` | The release manager requests the production release. | Product owner, after user acceptance testing |

### Select a branch model

| | Direct to `main` | Environment branches |
|---|---|---|
| **Flow** | Feature → `main` | Feature → `dev` → `uat` → `main` |
| **Testing** | On the preview URL of the feature branch | On a shared site for each environment |
| **Advantages** | Fast, with few merges. This is the default in this SOP. | Formal sign-off, and tests with several changes combined |
| **Considerations** | Combined changes are tested only after the merge | More merges. Branches drift apart unless they are kept aligned. |
| **Select when** | The team is small, or releases are frequent | Policy requires a UAT sign-off before each release |

With environment branches:

- Protect `dev`, `uat` and `main` with the same policies. See [Branches and protection](../../../c-azure-devops-and-github/code-repository/branches.md).
- Promote with merge commits, not squash commits. Squashing between environment branches causes repeated conflicts.
- After a hotfix to `main`, merge `main` back into `uat` and `dev`.

### One codebase, several sites

Each environment can be a separate EDS site that uses the same repository. Adobe calls this **repoless**.

| Site | Code | Content source | Address |
|---|---|---|---|
| Development | `dev` | Development AEM author | `https://dev--<site>-dev--<org>.aem.page` |
| UAT | `uat` | UAT AEM author | `https://uat--<site>-uat--<org>.aem.page` |
| Production | `main` | Production AEM author | `https://main--<site>--<org>.aem.live` |

`<site>` and `<org>` are the names in the EDS configuration. The branch in the address selects the code, and the site selects the content. Any branch can therefore be tested with the content of any site.

Set up the production site first. Then follow Adobe's guide to [stage and production environments](https://www.aem.live/developer/repoless-environments).

## Content lifecycle

<Figure caption="Content is edited, approved and published in the production author environment.">

![The maker edits in Universal Editor, previews the page and submits it. The checker reviews the preview, and either requests changes or approves. The approved version is published to the EDS live site, the CDN clears its copy, and www.example.com shows the updated page.](./img/content-lifecycle.svg)

</Figure>

This control is called **maker-checker**, or the four-eyes principle: the person who creates a change cannot approve it.

| Step | Role | Action |
|---|---|---|
| 1 | Maker | Edits the page in the production AEM author, with Universal Editor |
| 2 | Maker | Checks the page on the preview site |
| 3 | Maker | Starts the approval workflow in AEM |
| 4 | Checker | Reviews the preview, then approves it or requests changes |
| 5 | Checker or workflow | Publishes the approved version |

### Why content is not promoted

- The preview site already separates unpublished from published content, so a second author environment is not needed for review.
- Copying content between environments adds effort, and can overwrite newer changes.
- The development and UAT authors hold **test content**. They are used to test new blocks and models before release.

### Enforce the approval

A process that relies on agreement alone can be bypassed. Configure AEM as follows:

1. Create one group for makers and one for checkers. No person belongs to both for the same content.
2. Remove the publish permission from the maker group.
3. Create a workflow that assigns the page to the checker group, and publishes it only after approval.
4. Test with one account from each group.

**Expected result:** a maker cannot publish, and a checker can publish only through the workflow or after a review.

For the approval matrix and evidence, see [Approve and schedule](../../../f-content/publishing/approve-and-schedule.md).

## Coordinate both lifecycles

When a page needs a new block:

1. Release the code to `main`.
2. Confirm that existing pages still work.
3. Create the content in the production author.
4. Approve and publish it.

See [Release](../../../e-development/release/index.md).

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A block works on UAT, but not in production | The code has not been merged to `main`, or the site settings differ. Compare the configuration of both sites. |
| The UAT site shows production content | Its content source refers to the production author. Correct it in the site configuration. |
| The same conflict appears in every promotion | Changes were squashed between environment branches, or a hotfix was not merged back. Merge `main` into `uat` and `dev`. |
| A maker can publish | Another group gives the permission. Review all the groups of that user. |
| New fields are missing in the production editor | The component definitions are not on `main`. See [Universal Editor fields](../../../e-development/block-development/universal-editor-fields.md). |

## Next step

[Network and trust boundaries](./network-and-trust-boundaries.md)
