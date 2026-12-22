---
title: Page metadata
sidebar_position: 3
description: Set titles, descriptions and other page details, for one page or for many.
tags: [Metadata, SEO]
---

**Metadata** is information about a page that visitors don't see on the page itself. Search engines, social networks and your own blocks use it.

## Two ways to set it

| Way | Use it for |
|---|---|
| On the page | Details that are different for each page, such as the title and description |
| In the `metadata` sheet | Details shared by many pages, such as a template or a theme |

If both set the same property, the page wins.

<Figure caption="More specific settings replace broader ones.">

![A broad row in the sheet is replaced by a more specific row lower down, which is replaced by metadata on the page itself. The result goes into the HTML head.](./img/metadata-order.svg)

</Figure>

## Set it on one page

- **Documents:** add a table at the end of the page. Its first row says **Metadata**. Each row after that has a name and a value:

  | Metadata | |
  |---|---|
  | Title | Savings accounts |
  | Description | Compare our savings accounts and open one online. |
  | Image | *(the picture to show when the page is shared)* |

- **Universal Editor:** open the page's properties and fill in the fields.

## Set it for many pages

1. In the site's top folder, create a sheet called `metadata`.
2. Name the first column `URL`. Add one column for each property.
3. Add a row for each group of pages. `**` means everything under that path:

   | URL | Template | Robots |
   |---|---|---|
   | `/**` | | |
   | `/blog/**` | `article` | |
   | `/fragments/**` | | `noindex` |

4. **Put broad rows at the top and specific rows below.** EDS reads from top to bottom, and later rows win.
5. For AEM Sites, also [map the sheet's path](#aem-sites-map-the-sheets-path).
6. Preview the sheet, check a page, then publish it.

In this example, blog pages use an `article` template, and search engines are told to leave fragments out.

The boilerplate turns `template` and `theme` into CSS classes on the page's `body`, so `template: article` lets you style `body.article`.

## AEM Sites: map the sheet's path

In AEM Sites, a sheet is a spreadsheet page made from a template in the Sites console. AEM also needs to know its public address:

```text
/content/<site>/metadata:/metadata
```

- Newer sites keep path mappings in the configuration service.
- Older sites keep them in a file called `paths.json`, in the repository.

See Adobe's guides to [spreadsheets in AEM](https://www.aem.live/docs/authoring-tabular-data) and [path mapping](https://www.aem.live/developer/authoring-path-mapping). You need the same step for `redirects` and `placeholders`. Don't add `.json` to the address, because EDS adds it for you.

## Check it worked

1. Open `https://main--<repo>--<owner>.aem.page/metadata.json`. Your rows should be there.
2. Open a page, press `Ctrl + U` to see its source, and look for your value in a `<meta>` tag.

## If something is wrong

| What you see | What to do |
|---|---|
| `metadata.json` isn't found | Check the sheet's name and folder, and preview it. In AEM, check the path mapping. |
| The value isn't on the page | Check the `URL` pattern. |
| The wrong value appears | A lower row or the page itself has replaced it. |
| It works on preview but not live | Publish the sheet. |

## Next step

[Redirects and placeholders](./redirects-and-placeholders.md)
