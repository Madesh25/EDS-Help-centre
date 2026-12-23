---
title: Redirects and placeholders
sidebar_position: 4
description: URL redirects and centrally managed interface text.
tags: [Redirects, Placeholders]
---

## Redirects

A redirect forwards requests from one URL to another. Redirects are required when a page is moved, renamed or removed, and during site migration.

1. In the site's top folder, create a sheet called `redirects`.
2. Add two columns called `Source` and `Destination`.
3. In AEM Sites, [map the sheet's path](./metadata.md#aem-sites-map-the-sheets-path).
4. Add your redirects, then test and publish them as described in [Publish a sheet](../../c-build-and-publish/publishing/publish-shared-content.md#publish-a-sheet).

Good practice:

- Redirect to the final page. Avoid one redirect that leads to another.
- Redirect to the closest equivalent page rather than the home page.
- Before a launch, map every URL on the existing site to its destination.

Redirects in this sheet match one exact path each. For pattern rules, such as "everything under `/old/`", use your CDN.

## Placeholders

Placeholders are reusable interface labels, such as "Read more". Storing them in a sheet allows authors to edit and translate them without a code change.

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

### Use placeholders in a block

The boilerplate does not include the placeholder function. Add it as follows:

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

`read-more` in the sheet becomes `readMore` in the code. Always include a fallback, as above, in case the sheet cannot be loaded.

For another language, pass its folder: `fetchPlaceholders('/fr')`.

## Verification

- [ ] `https://main--<repo>--<owner>.aem.page/redirects.json` shows your redirects.
- [ ] `https://main--<repo>--<owner>.aem.page/placeholders.json` shows your labels.
- [ ] An old address leads to the new page.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The `.json` address is not found | Check the sheet's name and folder, and preview it. In AEM, check the path mapping. |
| A redirect does not work | Check the spelling of the column names. If the workbook has several tabs, the redirects must be on the one called `helix-default`. |
| A block shows the fallback text | Check the key. In the code, write it without hyphens and with a capital letter after each one. |
| Labels are right on preview but old on live | Publish the sheet. |

## Next step

[Query index and sitemap](./query-index-and-sitemap.md)
