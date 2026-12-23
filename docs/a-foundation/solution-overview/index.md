---
title: 2. Solution overview
sidebar_position: 2
description: Platform architecture, authoring approaches, page loading and project lifecycle.
sidebar_custom_props:
  summary: Architecture, lifecycle
tags: [Architecture]
---

import DocCardList from '@theme/DocCardList';

Edge Delivery Services (EDS) converts authored content into web pages and serves them from a content delivery network (CDN). Content and code are managed separately: authors use an authoring tool, developers use a Git repository, and EDS combines the two at delivery.

<Figure caption="Content, code and visitor paths in Edge Delivery Services.">

![Content goes from the author through the authoring tool to Edge Delivery. Code goes from the developer through Git and AEM Code Sync to Edge Delivery. Visitors reach the page through your CDN.](./img/how-eds-works.png)

</Figure>

For a complete implementation example, see the [quick start](../../getting-started/index.md).

## Topics in this section

<DocCardList />
