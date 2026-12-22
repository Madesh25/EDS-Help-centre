---
title: Plan the content model
sidebar_position: 2
description: Agree how authors will write each block before a developer builds it.
tags: [Content modelling, Blocks, Document-based authoring]
---

A **content model** is the agreed structure of a block: which rows, cells or fields an author fills in, and what each one means. Agree it **before** writing code. Changing it later can break pages that are already published.

## Principles

- **Make it easy to write.** Use few fields, clear names and sensible defaults.
- **Use default content where you can.** Headings, text and images don't need a block unless they behave in a special way.
- **Use a variant, not a new block,** when only the look changes. For example, **Cards (dark)**.
- **Use a fragment** for anything repeated on many pages.
- **Keep it flat.** Avoid blocks inside blocks.
- **Expect gaps.** Decide what happens when a field is left empty.

Adobe explains the thinking behind these rules in [David's Model](https://www.aem.live/docs/davidsmodel).

## From table to finished block

In a document, a block is a table. The first row holds its name, and the rows below hold its content:

| Cards (dark) | |
|---|---|
| *(image)* | **Title one**: short description |
| *(image)* | **Title two**: short description |

<Figure caption="How an authored table becomes HTML and then a finished block.">

![A Cards table with images and text becomes HTML, where each row is a div holding a div for each cell. The block's JavaScript and CSS turn it into two cards.](./img/table-to-block.png)

</Figure>

<Figure caption="The Cards block on Adobe's sample site.">

![A page titled Cards Example with rows of cards, each with a picture, a heading and a short description](./img/cards-block.png)

</Figure>

In Universal Editor, authors fill in fields instead of a table. EDS turns both into the same kind of HTML, so the block's code is almost the same.

## Steps

1. Take one block from the [agreed block list](../../a-foundation/prerequisites/plan-and-design.md).
2. Look for a similar one in the [Block Collection](https://www.aem.live/developer/block-collection). If one fits, use its structure.
3. Write down each row, cell or field.
4. Say which ones are required, and what happens if the others are empty.
5. List the variants.
6. Ask an author to fill in an example with real content, without your help.
7. Change the model if they got stuck, then save the example as a test page.

## Write it down

Keep one short table for each block, next to its test page:

| Field | Type | Required? | If it is empty |
|---|---|---|---|
| Image | Image | No | The card shows text only |
| Title | Heading | Yes | The card is not shown |
| Description | Text | No | Nothing is shown |
| Link | Link | No | The card can't be clicked |

**Variants:** `dark`. **Limit:** works best with 2 to 6 cards.

## Changing a model later

Published pages keep the old structure until somebody edits them. Follow [Make the code safe for existing pages](../../c-build-and-publish/release/release-a-change.md#make-the-code-safe-for-existing-pages).

## Next step

- Universal Editor: [Universal Editor fields](./universal-editor-fields.md)
- Document-based: [Build a block](../../c-build-and-publish/dev-standards/build-a-block.md)
