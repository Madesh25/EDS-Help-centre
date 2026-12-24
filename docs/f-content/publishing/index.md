---
title: 13. Publishing
sidebar_position: 2
description: Preview, publication, approval, shared content and page removal.
sidebar_custom_props:
  summary: Preview, approve
tags: [Preview, Publish]
---

import DocCardList from '@theme/DocCardList';

Publishing makes content available to visitors. It is independent of code releases and is performed by authors.

<Figure caption="Every page follows the same path: edit, preview, review, publish.">

![Edit in the authoring tool, preview on .aem.page, stakeholders review the preview address, publish to .aem.live, and production is refreshed. Below: unpublish removes the page from the live site, fragments and sheets must be published too, and rolling back means restoring a version and publishing again.](./img/publish-flow.png)

</Figure>

## Publishing actions

<Figure caption="What each action changes on the preview and live sites.">

![Preview updates only the preview site. Publish updates the live site. Unpublish removes the page from the live site and keeps the preview. Delete removes the page from both.](./img/actions.svg)

</Figure>

Saving a page changes neither site. Content reaches visitors only when it is published.

:::note[Universal Editor]
In AEM, publishing to **Live** updates the preview site as well as the live site. You can still publish to **Preview** alone, to check a page first.
:::

## Responsibilities

| Role | Responsibility |
|---|---|
| Content author | Edits, previews and publishes |
| Reviewer or approver | Checks the preview and agrees that it can go live |
| Site administrator | Gives people permission to publish |

## Prerequisites

- You can sign in to your authoring tool, and you have permission to publish.
- Any new block the page uses is already live. See [Release a change](../../e-development/release/release-a-change.md).

## Topics in this section

<DocCardList />

## Section checklist

- [ ] Authors are trained in the preview and publish process.
- [ ] The approval matrix is agreed.
- [ ] The live page is verified after each publication.
- [ ] Removed pages have a redirect where one is needed.
