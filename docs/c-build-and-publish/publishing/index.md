---
title: 12. Publishing
sidebar_position: 4
description: Move content from draft to live, share content across pages, and remove pages safely.
sidebar_custom_props:
  summary: Preview, approve
tags: [Preview, Publish]
---

import DocCardList from '@theme/DocCardList';

Publishing puts content in front of visitors. It is separate from releasing code: authors decide when each page goes live, and they don't need a developer to do it.

<Figure caption="Every page follows the same path: edit, preview, review, publish.">

![Edit in the authoring tool, preview on .aem.page, stakeholders review the preview address, publish to .aem.live, and production is refreshed. Below: unpublish removes the page from the live site, fragments and sheets must be published too, and rolling back means restoring a version and publishing again.](./img/publish-flow.png)

</Figure>

## Four actions to know

<Figure caption="What each action changes on the preview and live sites.">

![Preview updates only the preview site. Publish updates the live site. Unpublish removes the page from the live site and keeps the preview. Delete removes the page from both.](./img/actions.svg)

</Figure>

Saving or editing a page changes neither site. Nothing reaches visitors until someone publishes it.

:::note[Universal Editor]
In AEM, publishing to **Live** updates the preview site as well as the live site. You can still publish to **Preview** alone, to check a page first.
:::

## Who does what

| Role | Responsibility |
|---|---|
| Content author | Edits, previews and publishes |
| Reviewer or approver | Checks the preview and agrees that it can go live |
| Site administrator | Gives people permission to publish |

## Before you start

- You can sign in to your authoring tool, and you have permission to publish.
- Any new block the page uses is already live. See [Release a change](../release/release-a-change.md).

## Topics in this section

<DocCardList />

## Section checklist

- [ ] Every author knows the difference between preview and publish.
- [ ] The team has agreed who approves which content.
- [ ] Someone checks the live page after each publish.
- [ ] Removed pages have a redirect where one is needed.
