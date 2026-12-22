---
title: 6. Repo link
sidebar_position: 2
description: Connect your GitHub repository and your content source to Edge Delivery Services.
sidebar_custom_props:
  summary: GitHub to EDS
tags: [AEM Code Sync]
---

import DocCardList from '@theme/DocCardList';

A new site needs two connections. AEM Code Sync brings in the code from GitHub, and the content source tells EDS where the pages are.

<Figure caption="The three steps: connect the code, connect the content, then check the site.">

![Step 1: AEM Code Sync copies the GitHub repository to Edge Delivery. Step 2: the site configuration points to the content source. Step 3: open the preview address to check both.](./img/connect-code-and-content.svg)

</Figure>

**Who does this:** a developer with admin access to the GitHub repository. For Universal Editor, an AEM administrator helps.

## Before you start

- The repository exists. See [Create the repository](../code-repository/create-the-repository.md).
- You can install GitHub apps in your organisation, or know who can.
- You know the address of your document folder or AEM author environment.

:::tip[Universal Editor projects]
Set the content source address in the repository **before** you install AEM Code Sync, because the setup reads it. Do [Connect the content source](./connect-the-content-source.md) first.
:::

## Topics in this section

<DocCardList />

## Section checklist

- [ ] AEM Code Sync is installed on this repository only.
- [ ] The content source is connected.
- [ ] The `main` preview address shows your content with your styles.
- [ ] A test branch has its own preview address.
