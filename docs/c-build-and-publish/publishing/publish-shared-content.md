---
title: Publish shared content
sidebar_position: 2
description: Publish fragments and sheets, which affect many pages at once.
tags: [Publish, Fragments, Metadata, Redirects]
---

Some content is used by the whole site. It needs publishing too, and people often forget it.

- A **fragment** is a page whose content appears inside other pages, such as the footer.
- A **sheet** is a spreadsheet that EDS turns into data, such as the list of redirects.

<Figure caption="Publish a fragment once, and every page that uses it updates.">

![The footer fragment is edited in one place and published once. The home page, product pages and articles all show the new footer.](./img/fragment-reach.svg)

</Figure>

## What to publish

| Item | What it controls | If you forget to publish it |
|---|---|---|
| `nav` | The header and menu | The header is empty or out of date |
| `footer` | The footer | The footer is empty or out of date |
| Other fragments | Promotions, disclaimers and similar | A gap where the content should be |
| `metadata` | Titles, descriptions and settings for groups of pages | Pages use the old details |
| `redirects` | Old addresses that lead to new ones | Visitors see "page not found" |
| `placeholders`, if your project has it | Reusable labels, such as button text | Labels are missing or out of date |

## Publish a fragment

1. Edit the fragment, such as `footer`.
2. Preview it.
3. Open **a page that uses it** on the preview site. Check it on a phone and on a computer.
4. Ask for approval. A fragment can change the whole site, so it deserves a careful look.
5. Publish the fragment. You don't need to publish the pages again.

**New fragment?** Publish it before the page that uses it.

## Publish a sheet

These steps use redirects as the example.

1. Open the `redirects` sheet in the site's top folder.
2. Check that it has columns called `Source` and `Destination`.
3. Add one row for each redirect:

   | Source | Destination |
   |---|---|
   | `/old-page` | `/new-page` |

   `Source` is always a path on your site. `Destination` can be a path, or a full address on another site.

4. Preview the sheet.
5. Open the old address on the preview site. You should arrive at the new page.
6. Publish the sheet.

If the workbook has several tabs, EDS reads redirects only from the one called `helix-default`.

:::warning[A redirect hides the page]
If a page exists at the `Source` address, visitors are sent to the `Destination` instead. Check that you aren't redirecting a page you still need.
:::

## Check it worked

- [ ] Two or three pages show the new fragment on your own domain.
- [ ] Each new redirect goes to the right page.
- [ ] Nothing else on those pages has changed.

## If something is wrong

| What you see | What to do |
|---|---|
| The fragment doesn't appear | Check that it is published, and that the page links to its exact path. |
| It is right on preview, but old on live | Publish the fragment itself, not just the page. |
| A redirect doesn't work | Check the column names and the tab name, then publish the sheet again. |
| A page sends visitors back and forth | Two redirects point at each other. Remove one. |

## Next step

[Unpublish or delete a page](./unpublish-a-page.md)
