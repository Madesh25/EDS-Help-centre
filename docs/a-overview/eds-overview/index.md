---
title: 2. EDS overview
sidebar_position: 2
description: Core concepts, platform architecture, page loading and project lifecycle.
sidebar_custom_props:
  summary: Architecture, lifecycle
tags: [Architecture]
---

Edge Delivery Services (EDS) converts authored content into web pages and serves them from a content delivery network (CDN). Content and code are managed separately: authors use an authoring tool, developers use a Git repository, and EDS combines the two at delivery.

<Figure caption="Content, code and visitor paths in Edge Delivery Services.">

![Content goes from the author through the authoring tool to Edge Delivery. Code goes from the developer through Git and AEM Code Sync to Edge Delivery. Visitors reach the page through your CDN.](./img/how-eds-works.png)

</Figure>

## Reading order

Each topic builds on the previous one.

| | Topic | Explains |
|---|---|---|
| 1 | [EDS fundamentals](./fundamentals.md) | Content, code, blocks and pages |
| 2 | [Architecture](./architecture.md) | The complete picture, then each part in order |
| 3 | [Page loading sequence](./page-loading.md) | What happens in the visitor's browser |
| 4 | [End-to-end lifecycle](./lifecycle.md) | The phases of a project, with owners |
| 5 | [Enterprise architecture](./reference-architecture/index.md) | EDS with an existing website, company network and business APIs |

Topics 1 to 4 apply to every project. Topic 5 applies to large organisations and staged migrations.
