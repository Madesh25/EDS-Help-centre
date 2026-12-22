---
title: Install AEM Code Sync
sidebar_position: 1
description: Add the GitHub app that sends your code to EDS on every push.
tags: [AEM Code Sync, Repository]
---

AEM Code Sync is a GitHub app. Each time someone pushes to a branch, it copies the code to EDS. There is no build or deployment pipeline to run.

## Steps

1. Open the [AEM Code Sync app](https://github.com/apps/aem-code-sync) on GitHub and select **Configure**.
2. Choose the organisation that owns the repository.
3. Under repository access, choose **Only select repositories**.
4. Select your site's repository, then **Save**.
5. If a setup page opens, check the content source, add the people who will administer the site, and save.

:::warning[Don't choose "All repositories"]
The app publishes the code it can read. Give it access only to EDS site repositories.
:::

## If you can't install the app

Your organisation may allow only its owners to install apps. GitHub then sends them a request, and the app starts working after they approve it.

## Check it worked

1. Create a branch with a short name, such as `test-sync`, and push a small change to it.
2. Open `https://test-sync--<repo>--<owner>.aem.page/styles/styles.css`.
3. You should see your stylesheet. If you get a 404, check that the app has access to this repository.
4. Delete the test branch.
