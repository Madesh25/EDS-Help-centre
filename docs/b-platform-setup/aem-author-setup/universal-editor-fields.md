---
title: Universal Editor fields
sidebar_position: 3
description: Component definitions, field models and in-context editing.
tags: [Universal Editor, Content modelling, Blocks]
---

This page applies to Universal Editor projects only.

The available blocks and their fields are defined in a file named `_<name>.json`, stored with the block code.

| Part | Purpose |
|---|---|
| `definitions` | How the block appears in the **Add** menu |
| `models` | The fields authors fill in |
| `filters` | Which items a block with children accepts, such as cards inside **Cards** |

## Example: the notice block with a style choice

This example extends the block from [Block development](../../getting-started/block-development.md). It adds a **Style** list, so that authors can choose the warning style.

1. Create the following file in the block folder:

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
           },
           {
             "component": "select",
             "name": "classes",
             "label": "Style",
             "value": "",
             "valueType": "string",
             "options": [
               {
                 "name": "Normal",
                 "value": ""
               },
               {
                 "name": "Warning",
                 "value": "warning"
               }
             ]
           }
         ]
       }
     ],
     "filters": []
   }
   ```

   `classes` is a reserved name. AEM adds the chosen value to the block's CSS classes, so **Warning** becomes `class="notice warning"`.

2. Let authors place the block in a section. In `models/_section.json`, add `"notice"` to the `components` list under `filters`.
3. Build the combined files:

   ```bash
   npm run build:json
   ```

4. Check them:

   ```bash
   npm run lint
   ```

5. Commit the block, the `models` folder and the three `component-*.json` files, then release them through a pull request.

Never edit the `component-*.json` files by hand. The build overwrites them.

## Keep blocks editable

AEM marks each editable element with `data-aue-` attributes. If your JavaScript creates a new element in place of an old one, those markers are lost and authors cannot select it on the page.

Transfer them with `moveInstrumentation`, which the Universal Editor boilerplate provides:

```js title="blocks/notice/notice.js"
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Shows a short message in a highlighted box.
 * @param {Element} block The notice block, as the author wrote it
 */
export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'notice-content';

  const cell = block.querySelector(':scope > div > div');
  if (cell) {
    moveInstrumentation(cell, content);
    content.append(...cell.childNodes);
  }

  // Keep an empty notice in the editor, so that the author can still fill it in.
  const inEditor = window.location.hostname.endsWith('.adobeaemcloud.com');
  if (!content.textContent.trim() && !inEditor) {
    block.remove();
    return;
  }

  block.replaceChildren(content);
}
```

## Common field types

| `component` | Authors see |
|---|---|
| `text` | One line of text |
| `richtext` | Text with formatting |
| `reference` | An image picker |
| `aem-content` | A page or link picker |
| `select` | A list, to choose one |
| `multiselect` | A list, to choose several |
| `boolean` | An on or off switch |

See Adobe's [content modelling guide](https://www.aem.live/developer/component-model-definitions) for the full list and naming rules.

## Verification

1. Open a page in Universal Editor, select a section and choose **Add**. **Notice** is in the list.
2. Add it, type a message and choose **Warning**. The box changes colour.
3. Select the message on the page. Its field opens in the panel.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The block is not in the **Add** menu | Add it to `models/_section.json`, build again, and check that the change is on `main`. |
| A new field is missing | Run `npm run build:json` and commit the generated files. |
| You cannot select the block's text on the page | The markers were lost. Use `moveInstrumentation`. |
| The style does not change | Check that the option's `value` matches the class in your CSS. |
| Linting fails on the JSON | The message identifies the invalid field or rule. |

## Next step

[Block development standard](../../c-build-and-publish/dev-standards/build-a-block.md)
