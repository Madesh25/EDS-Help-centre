---
title: Branches and protection
sidebar_position: 3
description: Branching strategy, naming and protection of main.
tags: [Branches, Pull request]
---

`main` contains production code. All changes are made on short-lived branches and merged to `main` through a reviewed pull request.

## Branch flow

The recommended flow:

```text
feature/<ticket>-<short-name>  →  pull request  →  main
```

<Figure caption="From a feature branch to production.">

![Flow from a feature branch, through git push, branch preview and pull request, to main and then production](./img/branch-flow.png)

</Figure>

Each branch has a dedicated preview URL:

```text
https://<branch>--<repo>--<owner>.aem.page
```

Larger teams can add integration branches, for example `feature` → `develop` → `uat` → `main`. Each integration branch adds a merge to every change, so add them only where required.

## Branch naming

| Type of change | Pattern | Example |
|---|---|---|
| New feature | `feature/<ticket>-<short-name>` | `feature/123-hero` |
| Urgent production fix | `hotfix/<ticket>-<short-name>` | `hotfix/131-menu` |

- Use lower-case letters, digits and hyphens. The only slash is the one after the type.
- Preview addresses cannot contain a slash, so `feature/123-hero` should open at `feature-123-hero--<repo>--<owner>.aem.page`. Confirm this with the first branch. If the URL does not resolve, use the format `feature-123-hero` instead.
- Do not use two hyphens together. `--` separates the parts of the URL.
- Keep names short. The branch, repository and owner share one part of the web address, which cannot be longer than 63 characters, including the `--` separators.

## Protect main

<Figure caption="Changes reach main only through a checked and approved pull request.">

![A pull request needs a passing build check and one approval before it reaches main. A direct push is rejected.](./img/protect-main.svg)

</Figure>

Configure protection before the first feature branch is created. Admin access to the repository is required.

These steps apply to GitHub. For Azure Repos, see [Branch policies](../../c-build-and-publish/ci-cd/azure-devops.md#3-configure-branch-policies).

1. In GitHub, open **Settings**, then **Rules**, then **Rulesets**.
2. Create a new branch ruleset, set it to **Active** and target the default branch.
3. Turn on these rules:

   | Rule | Setting |
   |---|---|
   | Require a pull request before merging | At least one approval |
   | Require status checks to pass | The `build` check, which runs linting |
   | Block force pushes | On |
   | Restrict deletions | On |

4. Save the ruleset.
5. Confirm that a direct push to `main` is rejected.

:::note[Private repositories]
GitHub's free plan does not enforce rulesets on private repositories. Check your organisation's plan first.
:::

## Next step

For reviewing, merging and undoing a change, see [Release](../../c-build-and-publish/release/index.md).
