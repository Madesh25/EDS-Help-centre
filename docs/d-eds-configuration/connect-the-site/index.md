---
title: 8. Connect the site
sidebar_position: 1
description: Connection of the code repository and content source to Edge Delivery Services.
sidebar_custom_props:
  summary: Code and content to EDS
tags: [AEM Code Sync]
---

import DocCardList from '@theme/DocCardList';

A site requires two connections: code synchronisation from the Git repository, and a content source.

| Platform | Code synchronisation |
|---|---|
| Azure DevOps | [Cloud Manager or a GitHub mirror](../../c-azure-devops-and-github/ci-cd/azure-devops.md#4-connect-azure-repos-to-eds) |
| GitHub | [AEM Code Sync app](./install-aem-code-sync.md) |

The content source configuration applies to both platforms.

<Figure caption="The three steps: connect the code, connect the content, then check the site.">

![Step 1: code synchronisation copies the repository to Edge Delivery. Step 2: the site configuration points to the content source. Step 3: open the preview address to check both.](./img/connect-code-and-content.svg)

</Figure>

**Responsibility:** a developer with admin access to the repository. For Universal Editor, an AEM administrator helps.

## Prerequisites

- **Universal Editor:** the AEM environment is ready. See [Adobe and AEM setup](../../b-aem/adobe-setup/index.md).
- The repository exists. See [Create the repository](../../c-azure-devops-and-github/code-repository/create-the-repository.md).
- **Azure DevOps:** Cloud Manager access, or a GitHub repository for the mirror.
- **GitHub:** permission to install apps, or an identified approver.
- The URL of the document folder or AEM author environment is available.

:::tip[Universal Editor projects]
Set the content source address in the repository **before** you install AEM Code Sync, because the setup reads it. Do [Connect the content source](./connect-the-content-source.md) first.
:::

## Topics in this section

<DocCardList />

## Section checklist

- [ ] Code synchronisation is active for this repository only.
- [ ] The content source is connected.
- [ ] The `main` preview address shows your content with your styles.
- [ ] A test branch has its own preview address.
