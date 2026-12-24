---
title: Install AEM Code Sync
sidebar_position: 1
description: Installation of the GitHub app that synchronises code to EDS.
tags: [AEM Code Sync, Repository]
---

AEM Code Sync is a GitHub app. It synchronises code to EDS on every push to any branch. No separate deployment pipeline is required.

## Steps

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) on GitHub and select **Configure**.
2. Choose the organisation that owns the repository.
3. Under repository access, choose **Only select repositories**.
4. Select your site's repository, then **Save**.
5. If a setup page opens, check the content source, add the people who will administer the site, and save.

:::warning[Restrict repository access]
The app publishes all code that it can read. Do not select **All repositories**.
:::

## Approval requirements

Where app installation is restricted to organisation owners, GitHub sends them an approval request. Synchronisation starts after approval.

For repositories in Azure DevOps, install the app only on the GitHub mirror. It is not required with Cloud Manager. See [CI/CD with Azure DevOps](../../c-azure-devops-and-github/ci-cd/azure-devops.md).

## Verification

1. Create a branch with a short name, such as `test-sync`, and push a small change to it.
2. Open `https://test-sync--<repo>--<owner>.aem.page/styles/styles.css`.
3. Confirm that the stylesheet is displayed. A 404 response indicates that the app has no access to the repository.
4. Delete the test branch.
