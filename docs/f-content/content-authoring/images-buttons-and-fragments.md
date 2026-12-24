---
title: Images, buttons and shared content
sidebar_position: 2
description: Image requirements, button formatting, icons and reusable content.
tags: [Images, Fragments, Pages, Icons]
---

## Images

1. Use a high-resolution original. EDS generates optimised sizes for each device.
2. Keep the file well below 20 MB. Larger ones can stop the page from publishing.
3. Add **alt text**, a short description for people who cannot see the image:

   | Image | Alt text |
   |---|---|
   | A photo that adds information | "A family unpacking boxes in their new kitchen" |
   | A chart | The main point: "Sales rose from 40 to 65 between May and July" |
   | Pure decoration | Leave it empty |

4. Avoid text in images. It is not accessible, translatable or searchable.
5. Confirm usage rights.

## Buttons

Put the link **on a line of its own**, then format it:

| Format | Result |
|---|---|
| **Bold** | Main button |
| *Italic* | Secondary button |
| ***Bold and italic*** | Accent button |
| No formatting | An ordinary link |

These are the boilerplate conventions. Project-specific conventions may differ.

Use descriptive labels, such as "Compare savings accounts", rather than "Click here".

## Links to part of a page

Every heading has an ID made from its text, in lower case with hyphens. "How to apply" becomes `how-to-apply`.

- On the same page, link to `#how-to-apply`.
- From another page, link to `/savings#how-to-apply`.

Changing a heading changes its ID, so validate these links after editing.

## Icons

Type the icon's name between colons, such as `:search:`. EDS replaces it with the matching picture from the `icons` folder. The development team maintains the list of available icons.

## Fragments

Use a fragment for content shared by several pages, such as a disclaimer or a promotion.

1. Create a page for it in a folder called `fragments`.
2. Write the content as usual, then preview and publish it.
3. On each page that needs it, add the **Fragment** block and give it the fragment's address. In a document, you can put the link on its own line instead, if your project supports it.
4. Preview the page and confirm that the fragment is displayed.

Publishing an edited fragment updates every page that uses it. See [Publish shared content](../publishing/publish-shared-content.md).

## Bulk changes

| Content | Managed in |
|---|---|
| Titles, templates or settings for a group of pages | The [metadata sheet](../../d-eds-configuration/site-configuration/metadata.md#configure-bulk-metadata) |
| Old addresses | The [redirects sheet](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md) |
| Button labels and short text inside blocks | The [placeholders sheet](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md#placeholders) |

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A button shows as an ordinary link | It must be alone on its line, and bold or italic. |
| An icon shows as text, such as `:serch:` | Check the spelling, then ask a developer whether the icon exists. |
| The fragment is missing | Publish the fragment, then check its address. |
| A link to a heading does not work | Copy the ID from the page itself: right-click the heading, then **Inspect**. |

## Next step

[Preview and publish a page](../publishing/preview-and-publish.md)
