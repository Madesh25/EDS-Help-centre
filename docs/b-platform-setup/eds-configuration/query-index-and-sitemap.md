---
title: Query index and sitemap
sidebar_position: 5
description: Give your blocks and search engines an up-to-date list of pages.
toc_max_heading_level: 2
tags: [Query index, Sitemap, SEO]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The **query index** is a list of your published pages, with details such as the title and image. EDS updates it whenever someone publishes or unpublishes a page.

<Figure caption="Publishing a page updates the index, which feeds listings, search and the sitemap.">

![Published pages go into the query index at /query-index.json. The index feeds listings and search blocks for visitors, and the sitemap for search engines.](./img/index-flow.svg)

</Figure>

Use it for lists of articles, related pages, site search and the sitemap.

## Set up the index

<Tabs groupId="authoring">
<TabItem value="documents" label="Document-based" default>

New document-based sites keep the index in the configuration service, not in the repository.

1. Open the Index Admin tool at [tools.aem.live](https://tools.aem.live/).
2. Enter your organisation and site, then select **Add Index**.
3. Name it `default`, and set the address to `/query-index.json`.
4. Choose which pages to list. Include `/**`, and leave out `/drafts/**`, `/fragments/**`, `/nav`, `/footer` and `/**.json`.
5. Add these properties, then save:

   | Property | Select | Value |
   |---|---|---|
   | `title` | `head > meta[property="og:title"]` | `attribute(el, "content")` |
   | `description` | `head > meta[name="description"]` | `attribute(el, "content")` |
   | `image` | `head > meta[property="og:image"]` | `attribute(el, "content")` |
   | `robots` | `head > meta[name="robots"]` | `attribute(el, "content")` |

6. Select **Reindex** to add the pages you have already published.

Older sites may have a file called `helix-query.yaml` instead. It uses the same settings, as shown on the Universal Editor tab.

</TabItem>
<TabItem value="universal-editor" label="Universal Editor">

The boilerplate has a file called `helix-query.yaml` in its top folder.

1. Change it to match this example. If your index is called `pages`, keep that name.

   ```yaml title="helix-query.yaml"
   version: 1

   indices:
     default:
       include:
         - '/**'
       exclude:
         - '/drafts/**'
         - '/fragments/**'
         - '/nav'
         - '/footer'
         - '/**.json'
       target: /query-index.json
       properties:
         title:
           select: head > meta[property="og:title"]
           value: attribute(el, "content")
         description:
           select: head > meta[name="description"]
           value: attribute(el, "content")
         image:
           select: head > meta[property="og:image"]
           value: attribute(el, "content")
         robots:
           select: head > meta[name="robots"]
           value: attribute(el, "content")
         lastModified:
           select: none
           value: parseTimestamp(headers["last-modified"], "ddd, DD MMM YYYY hh:mm:ss GMT")
   ```

2. To test it, run `aem up --print-index`, open a page and read what the terminal prints.
3. Merge the file to `main` through a pull request.
4. Open the Index Admin tool at [tools.aem.live](https://tools.aem.live/) and select **Reindex**.

If your site keeps its index in the configuration service, the file is ignored. Use the Index Admin tool instead.

</TabItem>
</Tabs>

What the settings mean:

- **Include** and **exclude** choose which pages are listed.
- **Properties** are the details kept for each page. **Select** finds an element in the page's HTML, and **value** says what to take from it.
- Keep `robots`. The sitemap needs it to leave out pages marked `noindex`.

Every time you change these settings, reindex the site.

## Set up the sitemap

A **sitemap** tells search engines which pages exist. Without any setup, EDS makes one that lists your published pages. Set it up yourself when you want to build it from your own index, or when you have several languages.

- **Document-based:** use the sitemap settings at [tools.aem.live](https://tools.aem.live/).
- **Universal Editor:** edit `helix-sitemap.yaml` in the repository and merge it to `main`.

Both use the same settings:

```yaml title="helix-sitemap.yaml"
version: 1

sitemaps:
  default:
    origin: https://www.example.com
    source: /query-index.json
    destination: /sitemap.xml
    lastmod: YYYY-MM-DD
```

- `origin` is your production domain. Without it, addresses in the sitemap could use the wrong domain.
- `source` is the index you made above.

Publish a page afterwards, so that the sitemap is rebuilt.

## Leave a page out

| You want to | Do this |
|---|---|
| Hide a page from search engines | Set `Robots` to `noindex` in its metadata, then publish the page |
| Leave a page out of listings as well | Add its path to **exclude** in the index settings, then reindex |

Neither one makes a page private. Anyone with the address can still open it.

## Check it worked

- [ ] `/query-index.json` lists your published pages, with titles and descriptions.
- [ ] It doesn't list `nav`, `footer`, fragments or drafts.
- [ ] `/sitemap.xml` opens, and its addresses start with your own domain.

## If something is wrong

| What you see | What to do |
|---|---|
| `query-index.json` isn't found | Check that the index is saved in the Index Admin tool or, for a file, that it is on `main`. Then reindex. |
| A page is missing | Check that it is published, and that **exclude** doesn't match it. Then publish it again. |
| A property is empty | Open the page's source with `Ctrl + U` and check that the element in **select** is there. Your JavaScript hasn't run when EDS reads the page. |
| You changed the properties but old pages didn't update | Select **Reindex** in the Index Admin tool. |
| The list stops early | EDS sends 1,000 rows at a time unless you ask for more. Your block must request the rest, for example with `?offset=1000&limit=1000`. |

## Learn more

- [Indexing](https://www.aem.live/developer/indexing) and [Sitemaps](https://www.aem.live/developer/sitemap), in Adobe's documentation
