---
title: Block development standard
sidebar_position: 3
description: Standard procedure for developing and testing a block.
tags: [Blocks, AEM CLI, Quality assurance]
---

## Prerequisites

- The content model is agreed. See [Plan the content model](../../b-aem/authoring-setup/content-modelling.md).
- The local development server is running. See [Local development](./local-development.md).

## 1. Review existing blocks

Check the project `blocks` folder, then Adobe's [Block Collection](https://www.aem.live/developer/block-collection). Adapting a tested block is preferable to new development.

## 2. Inspect the source HTML

Create a sample page, or a test file in `drafts/`. Then add `.plain.html` to its address to view the HTML that EDS delivers **before** decoration:

```bash
curl http://localhost:3000/<page>.plain.html
```

In Windows PowerShell, use `curl.exe`.

<Figure caption="The raw HTML of a page: sections, default content and blocks, before any JavaScript runs.">

![A browser window showing plain HTML, with nested div elements for a hero block and a columns block, and a heading and paragraph between them](./img/plain-html.png)

</Figure>

- Each top-level `div` is a section.
- A `div` with a class, such as `class="cards"`, is a block. Inside it, each `div` is a row, and each `div` in a row is a cell.
- Everything else is default content.

## 3. Create the files

```text
blocks/<name>/<name>.js
blocks/<name>/<name>.css
```

The folder, both files and the block's name in the content must match. Use lower-case letters and hyphens. **Related Articles** in a document becomes `related-articles`.

## 4. Implement the JavaScript

Each block exports one `decorate` function with the following structure:

```js
/**
 * Loads and decorates the block.
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  // 1. Read the rows and cells the author filled in.
  // 2. Build clean markup: headings, lists, links and buttons.
  // 3. Universal Editor: keep the editing markers when you replace elements.
  // 4. Add event listeners.
}
```

- Move existing elements instead of copying their text. This keeps links and formatting.
- Find content by what it is, such as `querySelector('picture')`, not only by its position.
- Check that an element exists before using it.
- For step 3, see [Keep blocks editable](./universal-editor-fields.md#keep-blocks-editable).

## 5. Implement the CSS

Use a mobile-first approach. See [Styling and fonts](./styling-and-fonts.md).

## 6. Test the block

Maintain a test page that covers the following cases:

- [ ] typical content
- [ ] very long text, and very short text
- [ ] missing images, links or descriptions
- [ ] an empty block
- [ ] two of the same block on one page
- [ ] each variant

Validate keyboard operation, mobile layout and the browser console.

## Verification

Push the branch and open the test page on its preview address. The output matches the local version, with no console errors.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The block shows as plain rows of text | Its name does not match the folder, or the JavaScript has an error. Check the console. |
| It works once, but the second instance fails | You used `document.querySelector`. Use `block.querySelector` instead. |
| It works locally, but not on the branch | Check the case of file names. EDS URLs are case-sensitive, unlike Windows and macOS file systems. |
| Styles spill into other blocks | A selector does not start with the block's name. |

## Next step

- **Universal Editor:** [Universal Editor fields](./universal-editor-fields.md)
- **Document-based:** [Coding standards](./coding-standards.md)
