---
title: 7. EDS configuration
sidebar_position: 3
description: Environments, site settings, and the shared files and sheets that control the whole site.
sidebar_custom_props:
  summary: Environments, site features
tags: [Environments]
---

import DocCardList from '@theme/DocCardList';

Your code and content are connected. This section sets up what belongs to the site as a whole: its addresses, access, page details, redirects, listings and sitemap.

## Where each setting lives

| Setting | Where you change it | How it goes live |
|---|---|---|
| Access, content source, CDN, response headers | Site tools at [tools.aem.live](https://tools.aem.live/) | As soon as you save |
| Metadata, redirects, placeholders | Sheets, next to your content | Preview, then publish the sheet |
| Query index and sitemap | Site tools, or files in the repository for Universal Editor | Save, or merge to `main`, then reindex |

A **sheet** is a spreadsheet that EDS turns into data.

**Who does this:** a site administrator changes the settings, a developer sets up the index and sitemap, and authors look after the sheets.

## Before you start

- The code and content are connected. See [Repo link](../repo-link/index.md).
- At least one person has the administrator role for the site.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The team knows what each environment is for.
- [ ] At least two people are site administrators.
- [ ] The `metadata` and `redirects` sheets exist and are published.
- [ ] `/query-index.json` lists your published pages.
- [ ] `/sitemap.xml` uses your own domain.
