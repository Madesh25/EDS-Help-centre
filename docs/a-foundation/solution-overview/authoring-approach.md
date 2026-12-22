---
title: Choose an authoring approach
sidebar_position: 3
description: Compare document-based authoring with Universal Editor.
tags: [Universal Editor, Document-based authoring, Boilerplate]
---

Decide how authors will work before you create the repository, because each approach has its own boilerplate.

<Figure caption="Both approaches publish to the same delivery service.">

![In document-based authoring, authors write in da.live, Google Docs, Word or SharePoint and publish with Sidekick. With Universal Editor, they edit the page itself in AEM Sites and publish from AEM.](./img/authoring-approaches.svg)

</Figure>

## Compare them

| | Document-based | Universal Editor |
|---|---|---|
| **Where authors work** | Document Authoring (da.live), Google Docs, Word or SharePoint | AEM Sites as a Cloud Service |
| **How blocks are made** | Tables whose first row is the block name | Components with fields defined in JSON models |
| **Best for** | A fast start, simple workflows and teams used to documents | Teams already on AEM that need governance, workflows and assets in AEM |
| **Boilerplate** | `adobe/aem-boilerplate` | `adobe-rnd/aem-boilerplate-xwalk` |

## How to decide

1. If your content, assets or approval workflows are already in AEM, choose **Universal Editor**.
2. If you have no AEM as a Cloud Service licence, choose **document-based**.
3. If either would work, try one real page in each with two or three of your authors.

Record the decision and the reason for it. Then go to [Create the repository](../../b-platform-setup/code-repository/create-the-repository.md).
