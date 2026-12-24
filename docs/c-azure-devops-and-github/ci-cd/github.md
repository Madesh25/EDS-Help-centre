---
title: CI/CD with GitHub
sidebar_position: 2
description: Code synchronisation, GitHub Actions, branch protection and release.
tags: [CI/CD, GitHub, AEM Code Sync]
---

**Outcome:** pull requests are validated by GitHub Actions, and approved changes are released to the live site on merge.

## Prerequisites

- The repository was created from an Adobe boilerplate. See [Create the repository](../code-repository/create-the-repository.md).
- You have admin access to the repository.
- Rulesets are available. On private repositories, they require a paid GitHub plan.

## 1. Enable code synchronisation

Install the AEM Code Sync app on the repository. See [Install AEM Code Sync](../../d-eds-configuration/connect-the-site/install-aem-code-sync.md).

The app synchronises every branch to EDS. A deployment workflow is not required.

## 2. Configure the CI workflow

Both boilerplates include a workflow that runs linting on every push. Extend it as follows, or retain the default.

1. On a feature branch, update the workflow file:

   ```yaml title=".github/workflows/main.yaml"
   name: Build

   on:
     push:
       branches: [main]
     pull_request:
       branches: [main]

   permissions:
     contents: read

   concurrency:
     group: build-${{ github.ref }}
     cancel-in-progress: true

   jobs:
     build:
       runs-on: ubuntu-latest
       timeout-minutes: 10
       steps:
         - uses: actions/checkout@v6
         - uses: actions/setup-node@v6
           with:
             node-version: 24
             cache: npm
         - run: npm ci
         - run: npm run lint
   ```

2. For Universal Editor projects, add the [generated file check](./quality-gates.md#generated-files) as a final step.
3. Commit the file, push the branch and open a pull request.

| Setting | Purpose |
|---|---|
| `permissions` | Restricts the workflow token to read access |
| `concurrency` | Cancels superseded runs on the same branch |
| `npm ci` | Installs the exact versions in `package-lock.json` |

**Expected result:** the pull request shows a `build` check, and the check passes.

## 3. Protect the main branch

1. In the repository, open **Settings > Rules > Rulesets** and create a branch ruleset.
2. Set the ruleset to **Active**, and target the default branch.
3. Enable **Require a pull request before merging**, with at least one approval.
4. Enable **Require status checks to pass**, and add the `build` check. The check is listed only after it has run once.
5. Enable **Block force pushes** and **Restrict deletions**, then save the ruleset.

**Expected result:** a direct push to `main` is rejected, and a pull request with a failed check cannot be merged.

## 4. Release a change

1. Push the feature branch, and validate the change at `https://<branch>--<repo>--<owner>.aem.page`.
2. Open a pull request that includes the preview URL.
3. Obtain an approval, and confirm that the `build` check has passed.
4. Merge the pull request. AEM Code Sync releases `main` to the live site.
5. Verify the change at `https://main--<repo>--<owner>.aem.live`.

For the complete procedure, see [Release a change](../../e-development/release/release-a-change.md).

## Rollback

Select **Revert** on the merged pull request, then merge the resulting pull request. See [Roll back a change](../../e-development/release/roll-back.md).

## Secrets

The CI workflow requires no secrets. Where an additional workflow needs a credential, store it in **Settings > Secrets and variables > Actions**. Do not store credentials in the repository.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The workflow does not run | Confirm that the file is in `.github/workflows` and that Actions is enabled for the repository. |
| `npm ci` fails | `package.json` and `package-lock.json` are not consistent. Run `npm install` locally and commit the updated lock file. |
| The `build` check is not listed in the ruleset | Run the workflow once on a pull request, then edit the ruleset. |
| The check passes, but the preview is not updated | Confirm that AEM Code Sync has access to the repository. |
| The preview is updated, but the live site is not | Confirm that the pull request was merged to `main`, then check the CDN cache. |

## Related sections

- [Quality gates](./quality-gates.md)
- [Branches and protection](../code-repository/branches.md)
