---
title: Create a page
sidebar_position: 1
description: Page creation, structure, blocks and metadata.
toc_max_heading_level: 2
tags: [Pages, Blocks, Metadata]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Create the page

The folder and page name determine the URL. `/products/savings-account` is a page called `savings-account` in the `products` folder.

- Use lower-case letters, numbers and hyphens. Do not use spaces.
- Use short names and avoid dates.
- Plan names before creation. A later URL change requires a redirect.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

1. Open the right folder.
2. Create a document with the page's name. An existing page can be copied as a starting point.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. In AEM Sites, open the parent page.
2. Select **Create**, then **Page**, and choose the page template.
3. Enter the title and check the name.
4. Select the page, then **Edit**.

</TabItem>
</Tabs>

## Add the content

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

1. Write the main heading and use the **Heading 1** style.
2. Write the text. Use **Heading 2** for main headings, and **Heading 3** for headings inside those.
3. To start a new section, type three hyphens (`---`) on a line of their own.
4. To add a block, insert a table. Put the block's name in the first row and its content below:

   | Cards | |
   |---|---|
   | *(image)* | **Savings:** earn interest every month |
   | *(image)* | **Loans:** borrow for your home |

5. For a different style, add it in brackets: **Cards (dark)**.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. Select a section, then **Add**, then **Title** for the main heading. Set its type to `h1`.
2. Add **Text** for paragraphs and further headings.
3. To start a new section, select the page, then **Add**, then **Section**.
4. To add a block, select a section, then **Add**, then the block. Fill in its fields in the side panel.
5. For blocks with items, such as **Cards**, select the block, then **Add**, then **Card**.

</TabItem>
</Tabs>

Use one main heading (`h1`) on each page. Select heading levels by structure, not appearance. Screen readers and search engines depend on them.

## Page metadata

The following metadata is required on every page:

| Property | Guideline |
|---|---|
| Title | Different on every page, about 50 to 60 characters |
| Description | One or two sentences, about 150 characters |
| Image | Shown when someone shares the page |

See [Configure page-level metadata](../../d-eds-configuration/site-configuration/metadata.md#configure-page-level-metadata) for the procedure.

## Verification

Preview the page and compare it with the approved design. Then continue to [Preview and publish a page](../publishing/preview-and-publish.md).

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A block shows as plain text | Check the spelling of its name in the first row. |
| A block displays content in the wrong position | Compare it with the example page. A row or column may be missing. |
| The page has no gaps between sections | Check that `---` is on its own line. |
| The address is not what you expected | Rename the document, or change the page's name in AEM. |

## Next step

[Images, buttons and shared content](./images-buttons-and-fragments.md)
