---
title: "Step 4: Build a block"
sidebar_position: 5
description: Create a small "notice" component and test it before any author uses it.
tags: [Getting started, Blocks, AEM CLI]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Result:** a "notice" block that shows a message in a coloured box, with a second "warning" style.

<Figure caption="The finished notice block, in its normal and warning styles.">

![A test page with a green box saying the office is closed on Friday, and an orange box saying orders will arrive late](./img/notice-result.png)

</Figure>

## Create a branch

Never work directly on `main`. Stop the local server with `Ctrl + C`, then run:

```bash
git checkout -b notice-block
```

## Create a test page

You can test a block before anyone writes content for it.

1. Create a folder called `drafts` in the project.
2. Inside it, create this file. It copies the simple HTML that EDS sends for a page: each block is a `div`, with a `div` for each row and another for each cell.

   ```html title="drafts/notice.plain.html"
   <div>
     <h1>Notice test page</h1>
     <p>This text is default content. The box below is the notice block.</p>
     <div class="notice">
       <div>
         <div>
           <h2>Office closed</h2>
           <p>Our office is closed on Friday.</p>
         </div>
       </div>
     </div>
     <div class="notice warning">
       <div>
         <div>
           <p>Orders placed today will arrive late.</p>
         </div>
       </div>
     </div>
     <div class="notice">
       <div>
         <div></div>
       </div>
     </div>
   </div>
   ```

3. Open `.gitignore` and add `drafts/` on a new line, so that test pages stay on your computer.
4. Start the server with your test folder:

   ```bash
   aem up --html-folder drafts
   ```

5. Open `http://localhost:3000/drafts/notice`. You see plain text, because the block has no code yet.

The last notice on the page is empty on purpose. Authors sometimes leave a block empty, so your code must cope.

## Write the JavaScript

Create a folder called `notice` inside `blocks`, then create this file. EDS calls `decorate` once for every notice on the page.

```js title="blocks/notice/notice.js"
/**
 * Shows a short message in a highlighted box.
 * @param {Element} block The notice block, as the author wrote it
 */
export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'notice-content';

  // 1. Collect everything the author typed, whichever cell it is in.
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    content.append(...cell.childNodes);
  });

  // 2. If the author left the block empty, show nothing.
  if (!content.textContent.trim()) {
    block.remove();
    return;
  }

  // 3. Replace the original rows and cells with the finished markup.
  block.replaceChildren(content);
}
```

## Write the CSS

```css title="blocks/notice/notice.css"
.notice .notice-content {
  margin: 24px 0;
  padding: 16px 24px;
  border-left: 6px solid #1a7a48;
  background-color: #e8f5ee;
}

.notice.warning .notice-content {
  border-left-color: #c57a2c;
  background-color: #fdf2e8;
}
```

Two rules to remember:

- Start every selector with the block's name, so that your styles can't affect other blocks.
- Extra words in the block's name become extra classes. **Notice (warning)** becomes `class="notice warning"`. This is called a variant.

## Look at the result

Go back to `http://localhost:3000/drafts/notice`. You should see:

- [ ] one green box and one orange box
- [ ] nothing for the empty notice
- [ ] no red errors in the browser's console. Press `F12` to open it.

## Let authors use it

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

There is nothing more to do. Authors add a table whose first row says **Notice**, and EDS finds your code by name.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

Universal Editor needs to know which fields to show authors.

1. Create this file:

   ```json title="blocks/notice/_notice.json"
   {
     "definitions": [
       {
         "title": "Notice",
         "id": "notice",
         "plugins": {
           "xwalk": {
             "page": {
               "resourceType": "core/franklin/components/block/v1/block",
               "template": {
                 "name": "Notice",
                 "model": "notice"
               }
             }
           }
         }
       }
     ],
     "models": [
       {
         "id": "notice",
         "fields": [
           {
             "component": "richtext",
             "name": "text",
             "label": "Message",
             "value": "",
             "valueType": "string"
           }
         ]
       }
     ],
     "filters": []
   }
   ```

2. Open `models/_section.json`. In the `filters` part, add `"notice"` to the end of the `components` list. This lets authors place the block in a section. Put a comma after the item before it.
3. Build the combined files:

   ```bash
   npm run build:json
   ```

To let authors choose the warning style, and to keep the text editable on the page, continue with [Universal Editor fields](../b-platform-setup/aem-author-setup/universal-editor-fields.md) when you finish this guide.

</TabItem>
</Tabs>

## Check your code

```bash
npm run lint
```

It should finish without errors. If it lists any, `npm run lint:fix` corrects many of them.

## If something is wrong

| What you see | What to do |
|---|---|
| Still plain text | The folder, file and class names must all be exactly `notice`. |
| A red error in the console | Compare your JavaScript with the example, line by line. |
| Page not found at `/drafts/notice` | Start the server with `--html-folder drafts`, and check the file ends in `.plain.html`. |
| Styles don't change | Save the file, then refresh with `Ctrl + F5`. |
