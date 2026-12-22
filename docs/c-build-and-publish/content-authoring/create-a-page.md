---
title: Create a page
sidebar_position: 1
description: Start a page, structure it, add blocks and fill in its details.
toc_max_heading_level: 2
tags: [Pages, Blocks, Metadata]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Create the page

The page's folder and name become its web address. `/products/savings-account` is a page called `savings-account` in the `products` folder.

- Use lower-case letters, numbers and hyphens. Don't use spaces.
- Keep it short, and don't include dates that will go out of date.
- Choose carefully. Changing an address later needs a redirect.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

1. Open the right folder.
2. Create a document with the page's name. Copying a similar page is often quicker.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

1. In AEM Sites, open the parent page.
2. Select **Create**, then **Page**, and choose the page template.
3. Enter the title and check the name.
4. Select the page, then **Edit**.

</TabItem>
</Tabs>

## Add the content

Work from top to bottom.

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

Use one main heading (`h1`) on each page. Don't choose a heading level for its size. The levels are an outline that screen readers and search engines rely on.

## Fill in the page details

Every page needs these:

| Detail | Good practice |
|---|---|
| Title | Different on every page, about 50 to 60 characters |
| Description | One or two sentences, about 150 characters |
| Image | Shown when someone shares the page |

See [Set it on one page](../../b-platform-setup/eds-configuration/metadata.md#set-it-on-one-page) for where to enter them.

## Check it worked

Preview the page and compare it with your plan. Then go to [Preview and publish a page](../publishing/preview-and-publish.md).

## If something is wrong

| What you see | What to do |
|---|---|
| A block shows as plain text | Check the spelling of its name in the first row. |
| A block has the wrong content in the wrong place | Compare it with the example page. A row or column may be missing. |
| The page has no gaps between sections | Check that `---` is on its own line. |
| The address isn't what you expected | Rename the document, or change the page's name in AEM. |

## Next step

[Images, buttons and shared content](./images-buttons-and-fragments.md)
