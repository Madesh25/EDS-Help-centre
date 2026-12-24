---
title: Publish shared content
sidebar_position: 2
description: Publication of fragments and sheets that affect several pages.
tags: [Publish, Fragments, Metadata, Redirects]
---

Shared content is published separately from the pages that use it.

- A **fragment** is a page whose content appears inside other pages, such as the footer.
- A **sheet** is a spreadsheet that EDS turns into data, such as the list of redirects.

<Figure caption="Publish a fragment once, and every page that uses it updates.">

![The footer fragment is edited in one place and published once. The home page, product pages and articles all show the new footer.](./img/fragment-reach.svg)

</Figure>

## Shared content types

| Item | Scope | Effect if not published |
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
4. Ask for approval. Fragment changes can affect the entire site and require a full review.
5. Publish the fragment. You do not need to publish the pages again.

Publish a new fragment before the pages that use it.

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
5. Open the old address on the preview site. Confirm that it redirects to the new page.
6. Publish the sheet.

If the workbook has several tabs, EDS reads redirects only from the one called `helix-default`.

:::warning[A redirect hides the page]
If a page exists at the `Source` address, visitors are sent to the `Destination` instead. Confirm that the source page is no longer required.
:::

## Verification

- [ ] Two or three pages show the new fragment on the production domain.
- [ ] Each new redirect resolves to the correct page.
- [ ] Nothing else on those pages has changed.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The fragment does not appear | Check that it is published, and that the page links to its exact path. |
| It is right on preview, but old on live | Publish the fragment itself, not just the page. |
| A redirect does not work | Check the column names and the tab name, then publish the sheet again. |
| A redirect loop occurs | Two redirects point at each other. Remove one. |

## Next step

[Unpublish or delete a page](./unpublish-a-page.md)
