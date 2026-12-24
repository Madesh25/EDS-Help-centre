---
title: Example block
sidebar_position: 2
description: Implementation and local testing of a sample block.
tags: [Blocks, AEM CLI]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** a notice block that displays a highlighted message, with a warning variant.

<Figure caption="The finished notice block, in its normal and warning styles.">

![A test page with a green box saying the office is closed on Friday, and an orange box saying orders will arrive late](./img/notice-result.png)

</Figure>

## Create a feature branch

Direct commits to `main` are not permitted. Stop the local server, then run:

```bash
git checkout -b notice-block
```

## Create a test page

Local test pages allow a block to be tested before content exists.

1. Create a `drafts` folder in the project.
2. Create the following file. It reproduces the HTML that EDS delivers: each block is a `div`, with a `div` for each row and another for each cell.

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

3. Open `.gitignore` and add `drafts/` on a new line to exclude test pages from the repository.
4. Start the server with your test folder:

   ```bash
   aem up --html-folder drafts
   ```

5. Open `http://localhost:3000/drafts/notice`. The page displays unstyled text, because the block has no code.

The last notice is empty by design. Blocks must handle missing content.

## Implement the JavaScript

Create `blocks/notice/notice.js`. EDS calls `decorate` once for each instance of the block.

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

## Implement the CSS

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

Conventions:

- Start every selector with the block's name, to prevent side effects on other blocks.
- Options in brackets after the block name become CSS classes. **Notice (warning)** becomes `class="notice warning"`. These options are called variants.

## Verify the output

Reload `http://localhost:3000/drafts/notice` and confirm:

- [ ] one green box and one orange box
- [ ] nothing for the empty notice
- [ ] no errors in the browser console

## Enable the block for authors

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

No further configuration is required. Authors add a table with **Notice** in the first row, and EDS resolves the code by name.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

Universal Editor requires a definition of the authoring fields.

1. Create the following file:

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

2. Open `models/_section.json`. In the `filters` part, add `"notice"` to the end of the `components` list. This allows the block to be added to a section.
3. Build the combined files:

   ```bash
   npm run build:json
   ```

To let authors choose the warning style, and to keep the text editable on the page, continue with [Universal Editor fields](./universal-editor-fields.md) after completing this example.

</TabItem>
</Tabs>

## Run linting

```bash
npm run lint
```

The command must complete without errors. `npm run lint:fix` corrects many issues automatically.

## Commit and preview the branch

1. Stage the files. Universal Editor projects also include the field definitions:

   <Tabs groupId="authoring">
   <TabItem value="documents" label="Document-based" default>

   ```bash
   git add blocks/notice .gitignore
   ```

   </TabItem>
   <TabItem value="universal-editor" label="Universal Editor">

   ```bash
   git add blocks/notice .gitignore models component-definition.json component-models.json component-filters.json
   ```

   </TabItem>
   </Tabs>

2. Commit and push the branch:

   ```bash
   git commit -m "feat(notice): add notice block"
   ```

   ```bash
   git push -u origin notice-block
   ```

3. Confirm that the code has synchronised:

   ```text
   https://notice-block--<repo>--<owner>.aem.page/blocks/notice/notice.css
   ```

4. Test the block with authored content:

   - **Document-based:** create a page called `notice-test` with a table of one column and two rows. Type **Notice** in the first row and a message in the second. Preview the page, then open it at `https://notice-block--<repo>--<owner>.aem.page/notice-test`.
   - **Universal Editor:** authors cannot use the block until its field definitions are on `main`. Attach a screenshot of the local test page to the pull request instead.

## Release the block

Open a pull request, obtain an approval and merge it. See [Review and merge](../release/review-and-merge.md).

Release the code before the content that uses it. Otherwise, visitors see an unstyled block.

## Add the block to a page

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

1. In Document Authoring, open the `index` page.
2. Add a table with one column and two rows.
3. Type **Notice** in the first row. For the warning variant, type **Notice (warning)**.
4. Enter the message in the second row.

Afterwards, remove the `notice-test` page. See [Unpublish or delete a page](../../f-content/publishing/unpublish-a-page.md).

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. In AEM Sites, select the `index` page and choose **Edit**.
2. Select a section, then **Add**, then **Notice**.
3. Select the new block and enter the message in the **Message** field.

If **Notice** is not in the list, check that `component-definition.json` and `component-filters.json` on `main` both contain it, then reload the editor.

</TabItem>
</Tabs>

Then [preview and publish the page](../../f-content/publishing/preview-and-publish.md). The notice is displayed at `https://main--<repo>--<owner>.aem.live/`.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The block remains unstyled | The folder, file and class names must all be exactly `notice`. |
| A console error | Compare the JavaScript with the sample. |
| Page not found at `/drafts/notice` | Start the server with `--html-folder drafts`, and check the file ends in `.plain.html`. |
| Styles do not change | Save the file, then refresh with `Ctrl + F5`. |

## Next step

[Block development standard](./build-a-block.md)
