---
title: "6. Content publishing"
sidebar_position: 7
description: Adding the block to a page, preview and publication.
toc_max_heading_level: 2
tags: [Getting started, Preview, Publish]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** a published page at `https://main--<repo>--<owner>.aem.live` that uses the block.

Release code before the content that depends on it. Otherwise, visitors see an unstyled block.

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

### Add the block

1. In Document Authoring, open the `index` page.
2. Add a table with one column and two rows.
3. Type **Notice** in the first row. For the warning variant, type **Notice (warning)**.
4. Enter the message in the second row.

### Preview, then publish

1. Use the paper plane button, then **Preview**.
2. Check the page at `https://main--<repo>--<owner>.aem.page/`.
3. After validation, use the paper plane button again, then **Publish**.
4. Remove the `notice-test` page. See [Unpublish or delete a page](../c-build-and-publish/publishing/unpublish-a-page.md).

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

### Add the block

1. In AEM Sites, select the `index` page and choose **Edit**.
2. Select a section, then **Add**, then **Notice**.
3. Select the new block and enter the message in the **Message** field.

If **Notice** is not in the list, check that `component-definition.json` and `component-filters.json` on `main` both contain it, then reload the editor.

### Preview, then publish

1. Select **Publish** and choose **Preview**.
2. Check the page at `https://main--<repo>--<owner>.aem.page/`.
3. After validation, select **Publish** again and choose the live site.

</TabItem>
</Tabs>

## Verification

Open the live URL:

```text
https://main--<repo>--<owner>.aem.live/
```

The notice is displayed. If the header or footer is missing on the live site only, publish the `nav` and `footer` pages.

:::note[Standard delivery cycle]
All changes follow the same sequence: branch, build, review, merge, and publish the dependent content.
:::
