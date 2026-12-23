---
title: Choose an authoring approach
sidebar_position: 3
description: Compare document-based authoring with Universal Editor.
tags: [Universal Editor, Document-based authoring, Boilerplate]
---

Select the authoring approach before creating the repository. Each approach uses a different boilerplate.

<Figure caption="Both approaches publish to the same delivery service.">

![In document-based authoring, authors write in da.live, Google Docs, Word or SharePoint and publish with Sidekick. With Universal Editor, they edit the page itself in AEM Sites and publish from AEM.](./img/authoring-approaches.svg)

</Figure>

## Comparison

| | Document-based | Universal Editor |
|---|---|---|
| **Authoring environment** | Document Authoring (da.live), Google Docs, Word or SharePoint | AEM Sites as a Cloud Service |
| **Block authoring** | Tables whose first row is the block name | Components with fields defined in JSON models |
| **Best for** | Rapid delivery, simple workflows and document-oriented teams | Teams already on AEM that need governance, workflows and assets in AEM |
| **Boilerplate** | `adobe/aem-boilerplate` | `adobe-rnd/aem-boilerplate-xwalk` |

## Selection criteria

1. If your content, assets or approval workflows are already in AEM, choose **Universal Editor**.
2. If you have no AEM as a Cloud Service licence, choose **document-based**.
3. If both are viable, evaluate each with a representative page and two or three authors.

Record the decision and its rationale, then proceed to [Create the repository](../../b-platform-setup/code-repository/create-the-repository.md).
