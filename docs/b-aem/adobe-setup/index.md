---
title: 4. Adobe and AEM setup
sidebar_position: 1
description: Adobe account, Cloud Manager program, AEM environment and user access.
sidebar_custom_props:
  summary: Account, environments, access
tags: [Adobe account, Cloud Manager, Access]
---

import DocCardList from '@theme/DocCardList';

This section prepares the Adobe side of a project: the account, the Cloud Manager program, the AEM environments and the access for each user.

<Figure caption="The five steps, in order.">

![Create the Adobe account and open the Admin Console, assign the Cloud Manager roles, create a program, create an environment, then give users access to AEM](./img/adobe-setup-steps.svg)

</Figure>

## Requirements by authoring approach

| Authoring approach | Required steps |
|---|---|
| Document-based, without Cloud Manager | [Create an Adobe account](./adobe-account.md#create-an-adobe-account) only. No AEM licence is needed. |
| Document-based, with Azure DevOps or the Adobe-managed CDN through Cloud Manager | Account, Cloud Manager roles and a program with Edge Delivery Services |
| Universal Editor | All steps |

To select an approach, see [Choose an authoring approach](../authoring-setup/authoring-approach.md).

## How Adobe organises access

<Figure caption="An organisation contains programs, and a program contains environments and Edge Delivery sites.">

![The Adobe organisation holds users and licences. Inside it, a program holds the development, stage and production environments, and the Edge Delivery site, which reads code from Git and content from AEM author.](./img/adobe-hierarchy.svg)

</Figure>

| Term | Meaning |
|---|---|
| **Organisation** | The company's account with Adobe. It holds the licences and users. |
| **Admin Console** | The site where the organisation's administrators manage users and licences |
| **Product profile** | A set of permissions for one product. Users receive access when they are added to a profile. |
| **Cloud Manager** | The site where programs, environments and pipelines are managed |
| **Program** | A container for the environments and sites of one business initiative |
| **Environment** | One running copy of AEM, such as development or production |
| **Author** | The AEM service where content is edited |

**Responsibility:** the organisation's Adobe system administrator, with the tech lead.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] At least two people are system administrators in the Admin Console.
- [ ] The program includes Edge Delivery Services.
- [ ] The AEM author environment opens, and its address is recorded.
- [ ] Every team member can sign in with the correct permissions.
