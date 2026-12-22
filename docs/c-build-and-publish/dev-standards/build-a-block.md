---
title: Build a block
sidebar_position: 1
description: A repeatable way to build any block, from its raw HTML to a tested result.
tags: [Blocks, AEM CLI, Quality assurance]
---

## Before you start

- The content model is agreed. See [Plan the content model](../../b-platform-setup/aem-author-setup/content-modelling.md).
- The site runs on your computer. See [Step 3: Run it on your computer](../../start-here/step-3-run-it-locally.md).

## 1. Look for one that exists

Check your own `blocks` folder, then Adobe's [Block Collection](https://www.aem.live/developer/block-collection). Copying a tested block and changing its style is quicker and safer than starting again.

## 2. Read the raw HTML

Create a sample page, or a test file in `drafts/`. Then add `.plain.html` to its address to see what EDS sends **before** your code runs:

```bash
curl http://localhost:3000/<page>.plain.html
```

On Windows PowerShell, type `curl.exe` instead of `curl`.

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

## 4. Write the JavaScript

Every block has one `decorate` function. Follow this order:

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
- Check that something exists before you use it.
- For step 3, see [Keep blocks editable](../../b-platform-setup/aem-author-setup/universal-editor-fields.md#keep-blocks-editable).

## 5. Write the CSS

Style the smallest screen first, then add larger ones. See [Styling and fonts](./styling-and-fonts.md).

## 6. Test it

Put all of these on one test page, and keep it for next time:

- [ ] typical content
- [ ] very long text, and very short text
- [ ] missing images, links or descriptions
- [ ] an empty block
- [ ] two of the same block on one page
- [ ] each variant

Then check it with a keyboard, on a phone-sized screen, and with the browser's console open.

## Check it worked

Push the branch and open the test page on its preview address. It should look the same as on your computer, with no red errors in the console.

## If something is wrong

| What you see | What to do |
|---|---|
| The block shows as plain rows of text | Its name doesn't match the folder, or the JavaScript has an error. Check the console. |
| It works once, but the second one on the page is wrong | You used `document.querySelector`. Use `block.querySelector` instead. |
| It works locally, but not on the branch | Check capital letters in file names. Windows and Mac ignore them, but the web doesn't. |
| Styles spill into other blocks | A selector doesn't start with the block's name. |

## Next step

[Coding standards](./coding-standards.md)
