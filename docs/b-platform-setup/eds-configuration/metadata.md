---
title: Page metadata
sidebar_position: 3
description: Page-level and bulk metadata configuration.
tags: [Metadata, SEO]
---

**Metadata** describes a page to search engines, social networks and site code. It is not displayed on the page.

## Configuration levels

| Level | Use |
|---|---|
| On the page | Values unique to a page, such as the title and description |
| In the `metadata` sheet | Values shared by several pages, such as a template or a theme |

Page-level values take precedence.

<Figure caption="More specific settings replace broader ones.">

![A broad row in the sheet is replaced by a more specific row lower down, which is replaced by metadata on the page itself. The result goes into the HTML head.](./img/metadata-order.svg)

</Figure>

## Configure page-level metadata

- **Documents:** add a table at the end of the page. Its first row says **Metadata**. Each row after that has a name and a value:

  | Metadata | |
  |---|---|
  | Title | Savings accounts |
  | Description | Compare our savings accounts and open one online. |
  | Image | *(the picture to show when the page is shared)* |

- **Universal Editor:** open the page's properties and fill in the fields.

## Configure bulk metadata

1. In the site's top folder, create a sheet called `metadata`.
2. Name the first column `URL`. Add one column for each property.
3. Add a row for each group of pages. `**` means everything under that path:

   | URL | Template | Robots |
   |---|---|---|
   | `/**` | | |
   | `/blog/**` | `article` | |
   | `/fragments/**` | | `noindex` |

4. **Put broad rows at the top and specific rows below.** EDS reads from top to bottom, and later rows take precedence.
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

See Adobe's guides to [spreadsheets in AEM](https://www.aem.live/docs/authoring-tabular-data) and [path mapping](https://www.aem.live/developer/authoring-path-mapping). You need the same step for `redirects` and `placeholders`. Do not add `.json` to the address, because EDS adds it for you.

## Verification

1. Open `https://main--<repo>--<owner>.aem.page/metadata.json`. Your rows should be there.
2. Open a page, press `Ctrl + U` to see its source, and look for your value in a `<meta>` tag.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| `metadata.json` is not found | Check the sheet's name and folder, and preview it. In AEM, check the path mapping. |
| The value is not on the page | Check the `URL` pattern. |
| The wrong value appears | A lower row or the page itself has replaced it. |
| It works on preview but not live | Publish the sheet. |

## Next step

[Redirects and placeholders](./redirects-and-placeholders.md)
