---
title: Images, buttons and shared content
sidebar_position: 2
description: Everyday tasks for authors, from image descriptions to reusable content.
tags: [Images, Fragments, Pages, Icons]
---

## Images

1. Use a large, good-quality original. EDS makes smaller copies for each screen.
2. Keep the file well below 20 MB. Larger ones can stop the page from publishing.
3. Add **alt text**, a short description for people who can't see the image:

   | Image | Alt text |
   |---|---|
   | A photo that adds information | "A family unpacking boxes in their new kitchen" |
   | A chart | The main point: "Sales rose from 40 to 65 between May and July" |
   | Pure decoration | Leave it empty |

4. Don't put important words inside an image. They can't be read aloud, translated or searched.
5. Check that you have the right to use it.

## Buttons

Put the link **on a line of its own**, then format it:

| Format | Result |
|---|---|
| **Bold** | Main button |
| *Italic* | Secondary button |
| ***Bold and italic*** | Accent button |
| No formatting | An ordinary link |

This is how the boilerplate works. Your project may use different styles, so check with a developer.

Write what happens next: "Compare savings accounts", not "Click here".

## Links to part of a page

Every heading has an ID made from its text, in lower case with hyphens. "How to apply" becomes `how-to-apply`.

- On the same page, link to `#how-to-apply`.
- From another page, link to `/savings#how-to-apply`.

If someone changes the heading, the link stops working, so check these links after an edit.

## Icons

Type the icon's name between colons, such as `:search:`. EDS replaces it with the matching picture from the `icons` folder. Ask a developer for the list of names.

## Fragments: write once, use on many pages

Use a fragment for anything you would otherwise copy, such as a disclaimer or a promotion.

1. Create a page for it in a folder called `fragments`.
2. Write the content as usual, then preview and publish it.
3. On each page that needs it, add the **Fragment** block and give it the fragment's address. In a document, you can put the link on its own line instead, if your project supports it.
4. Preview the page. You should see the fragment's content.

To change it everywhere, edit the fragment and publish it once. See [Publish shared content](../publishing/publish-shared-content.md).

## Change many pages at once

| You want to change | Use |
|---|---|
| Titles, templates or settings for a group of pages | The [metadata sheet](../../b-platform-setup/eds-configuration/metadata.md#set-it-for-many-pages) |
| Old addresses | The [redirects sheet](../../b-platform-setup/eds-configuration/redirects-and-placeholders.md) |
| Button labels and short text inside blocks | The [placeholders sheet](../../b-platform-setup/eds-configuration/redirects-and-placeholders.md#placeholders) |

## If something is wrong

| What you see | What to do |
|---|---|
| A button shows as an ordinary link | It must be alone on its line, and bold or italic. |
| An icon shows as text, such as `:serch:` | Check the spelling, then ask a developer whether the icon exists. |
| The fragment is missing | Publish the fragment, then check its address. |
| A link to a heading doesn't work | Copy the ID from the page itself: right-click the heading, then **Inspect**. |

## Next step

[Preview and publish a page](../publishing/preview-and-publish.md)
