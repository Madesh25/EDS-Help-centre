---
title: EDS fundamentals
sidebar_position: 1
description: Core concepts, page structure and environments in Edge Delivery Services.
tags: [Blocks, Architecture]
---

## Operating model

Edge Delivery Services separates content from code and combines them at delivery.

- **Content** is created by authors in documents or in AEM.
- **Code** is written by developers in JavaScript and CSS, and stored in a Git repository.
- **Delivery** combines the two. EDS serves the content as semantic HTML, and the site's JavaScript and CSS decorate it in the browser.

The architecture requires no application server and no build step.

## Page structure

<Figure caption="Pages consist of sections, which contain default content and blocks.">

![A page with a header and footer, which are fragments. Between them are two sections. Each section holds default content, such as headings and text, and a block, such as hero or cards.](./img/page-parts.svg)

</Figure>

Development work centres on **blocks**, which are reusable components. Headings, paragraphs, images and links are **default content** and require styling only.

## Block rendering

<Figure caption="Block rendering, from authored content to final markup.">

![The author writes a table or fills in fields. EDS sends simple HTML with rows and cells. The block's JavaScript turns it into clean markup and its CSS styles it. The visitor sees the finished block.](./img/block-steps.svg)

</Figure>

EDS resolves code by name. A block called **Notice** loads `blocks/notice/notice.js` and `blocks/notice/notice.css`. No further registration is required for document-based authoring. Universal Editor also requires a JSON definition of the authoring fields.

## Environments

| URL | Code | Content |
|---|---|---|
| `http://localhost:3000` | Local working copy | Previewed |
| `https://<branch>--<repo>--<owner>.aem.page` | The specified branch | Previewed |
| `https://main--<repo>--<owner>.aem.live` | `main` | Published |

`<owner>` is the EDS organisation, and `<repo>` is the EDS site. For GitHub projects, these are the GitHub organisation or user name and the repository name.

## Comparison with other platforms

| Conventional approach | EDS equivalent |
|---|---|
| React or another framework | JavaScript modules and CSS, without a build step |
| Database and page templates | Authored content, with blocks providing the presentation |
| AEM components in Java and HTL | Blocks in JavaScript and CSS |
| Deployment pipeline | Code synchronisation on push. Merging to `main` releases the code. |
| Development, test and stage servers | A dedicated URL for each branch |
| Manual cache clearing after a release | Automatic invalidation, subject to one-time CDN configuration |

:::warning[Code and content are released independently]
Previewing or publishing a page does not release code, and merging code does not publish content.
:::

## Next step

[Architecture](./architecture.md)
