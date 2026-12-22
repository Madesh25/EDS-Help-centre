---
title: Redirects and placeholders
sidebar_position: 4
description: Send old addresses to new ones, and keep short labels in one place.
tags: [Redirects, Placeholders]
---

## Redirects

A redirect sends visitors from an old address to a new one. You need them when you move, rename or remove a page, and when a new site replaces an old one.

1. In the site's top folder, create a sheet called `redirects`.
2. Add two columns called `Source` and `Destination`.
3. In AEM Sites, [map the sheet's path](./metadata.md#aem-sites-map-the-sheets-path).
4. Add your redirects, then test and publish them as described in [Publish a sheet](../../c-build-and-publish/publishing/publish-shared-content.md#publish-a-sheet).

Good practice:

- Point straight to the final page. Avoid one redirect that leads to another.
- Send visitors to the closest matching page, not always to the home page.
- Before a launch, list every address on the old site and decide where each one goes.

Redirects in this sheet match one exact path each. For pattern rules, such as "everything under `/old/`", use your CDN.

## Placeholders

Placeholders are short pieces of text that blocks use, such as "Read more" on a button. Keeping them in a sheet lets authors change or translate them without a developer.

### Create the sheet

1. In the site's top folder, create a sheet called `placeholders`.
2. Add two columns, `Key` and `Text`:

   | Key | Text |
   |---|---|
   | `read-more` | Read more |
   | `search-label` | Search this site |

3. In AEM Sites, [map the sheet's path](./metadata.md#aem-sites-map-the-sheets-path).
4. Preview and publish it.

For a site in several languages, put one sheet in each language's folder. Use the same keys and translate the text.

### Use it in a block

The boilerplate doesn't include the function that reads placeholders, so add it once:

1. Copy [`placeholders.js`](https://github.com/adobe/aem-block-collection/blob/main/scripts/placeholders.js) from Adobe's Block Collection into your `scripts` folder.
2. Use it in your block:

   ```js title="blocks/teaser/teaser.js"
   import { fetchPlaceholders } from '../../scripts/placeholders.js';

   export default async function decorate(block) {
     const placeholders = await fetchPlaceholders();
     const link = block.querySelector('a');
     if (link) link.textContent = placeholders.readMore || 'Read more';
   }
   ```

`read-more` in the sheet becomes `readMore` in the code. Always include a fallback, as above, in case the sheet can't be loaded.

For another language, pass its folder: `fetchPlaceholders('/fr')`.

## Check it worked

- [ ] `https://main--<repo>--<owner>.aem.page/redirects.json` shows your redirects.
- [ ] `https://main--<repo>--<owner>.aem.page/placeholders.json` shows your labels.
- [ ] An old address leads to the new page.

## If something is wrong

| What you see | What to do |
|---|---|
| The `.json` address isn't found | Check the sheet's name and folder, and preview it. In AEM, check the path mapping. |
| A redirect doesn't work | Check the spelling of the column names. If the workbook has several tabs, the redirects must be on the one called `helix-default`. |
| A block shows the fallback text | Check the key. In the code, write it without hyphens and with a capital letter after each one. |
| Labels are right on preview but old on live | Publish the sheet. |

## Next step

[Query index and sitemap](./query-index-and-sitemap.md)
