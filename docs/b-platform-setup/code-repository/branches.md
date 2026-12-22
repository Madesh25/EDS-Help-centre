---
title: Branches and protection
sidebar_position: 3
description: How code moves from a feature branch to production, and how to protect main.
tags: [Branches, Pull request]
---

`main` is production code. Everything else happens on short-lived branches that reach `main` through a reviewed pull request.

## Branch flow

This simple flow works for most teams:

```text
feature/<ticket>-<short-name>  →  pull request  →  main
```

<Figure caption="From a feature branch to production.">

![Flow from a feature branch, through git push, branch preview and pull request, to main and then production](./img/branch-flow.png)

</Figure>

Every pushed branch gets its own preview URL, so you don't need extra servers for testing:

```text
https://<branch>--<repo>--<owner>.aem.page
```

Larger teams can add integration branches, for example `feature` → `develop` → `uat` → `main`. Add them only if you need them, because each one adds another merge to every change.

## Name your branches

| Type of change | Pattern | Example |
|---|---|---|
| New feature | `feature/<ticket>-<short-name>` | `feature/123-hero` |
| Urgent production fix | `hotfix/<ticket>-<short-name>` | `hotfix/131-menu` |

- Use lower-case letters, digits and hyphens. The only slash is the one after the type.
- Preview addresses can't contain a slash, so `feature/123-hero` should open at `feature-123-hero--<repo>--<owner>.aem.page`. Check this with your first branch. If the address doesn't open, name branches `feature-123-hero` instead.
- Don't use two hyphens together. `--` separates the parts of the URL.
- Keep names short. The branch, repository and owner share one part of the web address, which can't be longer than 63 characters, including the `--` separators.

## Protect main

<Figure caption="Changes reach main only through a checked and approved pull request.">

![A pull request needs a passing build check and one approval before it reaches main. A direct push is rejected.](./img/protect-main.svg)

</Figure>

Set this up before the first feature branch. You need admin access to the repository.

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
5. Try to push a small change straight to `main`. GitHub should reject it.

:::note[Private repositories]
GitHub's free plan does not enforce rulesets on private repositories. Check your organisation's plan first.
:::

## Next step

For reviewing, merging and undoing a change, see [Release](../../c-build-and-publish/release/index.md).
