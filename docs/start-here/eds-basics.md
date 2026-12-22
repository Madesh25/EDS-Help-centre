---
title: EDS basics
sidebar_position: 1
description: The few ideas that everything else depends on, and how EDS differs from what you know.
tags: [Getting started, Blocks, Architecture]
---

Read this page once before you start. It covers what is different about EDS.

## The main idea

**Authors own the content. Developers own the code. EDS joins them together.**

- Authors write pages in a document or in AEM. They don't touch code.
- Developers write plain JavaScript and CSS in GitHub. They don't write the pages.
- When someone opens a page, EDS sends the content as simple HTML. Your JavaScript and CSS then turn it into the finished design in the browser.

There is no server to run and no build to wait for.

## The parts of a page

<Figure caption="Every page is made of sections, which hold default content and blocks.">

![A page with a header and footer, which are fragments. Between them are two sections. Each section holds default content, such as headings and text, and a block, such as hero or cards.](./img/page-parts.svg)

</Figure>

As a developer, you mostly work on **blocks**. Headings, paragraphs, images and links are **default content**. They need only styling, not a block.

## How a block is made

<Figure caption="How an author's words become a finished block.">

![The author writes a table or fills in fields. EDS sends simple HTML with rows and cells. The block's JavaScript turns it into clean markup and its CSS styles it. The visitor sees the finished block.](./img/block-steps.svg)

</Figure>

If an author adds a block called **Notice**, EDS looks for `blocks/notice/notice.js` and `blocks/notice/notice.css`. The names must match. There is nothing else to register for documents. Universal Editor also needs a file that describes the author's fields.

## Three addresses to remember

| Address | What it shows |
|---|---|
| `http://localhost:3000` | Your unsaved-to-GitHub code, with previewed content |
| `https://<branch>--<repo>--<owner>.aem.page` | One branch's code, with **previewed** content |
| `https://main--<repo>--<owner>.aem.live` | The code on `main`, with **published** content |

`<owner>` is your GitHub organisation or user name, and `<repo>` is the repository name.

## If you already know another platform

| You are used to | In EDS |
|---|---|
| Building with React or another framework | Plain JavaScript and CSS, with no build step |
| A database and page templates | Pages are authored as content. Blocks supply the design. |
| AEM components in Java and HTL | Blocks in JavaScript and CSS |
| Deploying through a pipeline | Merging to `main` puts the code live |
| Dev, test and stage servers | Every branch gets its own address |
| Clearing caches after a release | EDS clears its own cache. Your CDN needs a one-time setup. |

:::warning[The mistake most newcomers make]
Previewing or publishing a page does **not** release your code, and merging code does **not** publish a page. They are two separate actions.
:::
