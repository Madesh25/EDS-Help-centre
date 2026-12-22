---
title: "Step 6: Publish content"
sidebar_position: 7
description: Use the block on a real page, then preview and publish it.
toc_max_heading_level: 2
tags: [Getting started, Preview, Publish]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Result:** a published page at `https://main--<repo>--<owner>.aem.live` that uses your block.

Merge the code before you publish content that needs it. Otherwise visitors see the block without its design.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

### Add the block

1. In Document Authoring, open the `index` page.
2. Add a table with one column and two rows.
3. Type **Notice** in the first row. For the orange style, type **Notice (warning)**.
4. Type your message in the second row.

### Preview, then publish

1. Use the paper plane button, then **Preview**.
2. Check the page at `https://main--<repo>--<owner>.aem.page/`.
3. If it looks right, use the paper plane button again, then **Publish**.
4. Remove the `notice-test` page. See [Unpublish or delete a page](../c-build-and-publish/publishing/unpublish-a-page.md).

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

### Add the block

1. In AEM Sites, select the `index` page and choose **Edit**.
2. Select a section, then **Add**, then **Notice**.
3. Select the new block and type your message in the **Message** field.

If **Notice** is not in the list, check that `component-definition.json` and `component-filters.json` on `main` both contain it, then reload the editor.

### Preview, then publish

1. Select **Publish** and choose **Preview**.
2. Check the page at `https://main--<repo>--<owner>.aem.page/`.
3. If it looks right, select **Publish** again and choose the live site.

</TabItem>
</Tabs>

## Check it worked

Open the live address:

```text
https://main--<repo>--<owner>.aem.live/
```

You should see your notice. If the header or footer is missing here but not on preview, publish the `nav` and `footer` pages too.

:::tip[You have now done the whole cycle]
Every change follows this same path: branch, build, review, merge, then publish the content that uses it.
:::
