---
title: 9. Site configuration
sidebar_position: 2
description: Environments, site settings, and site-wide files and sheets.
sidebar_custom_props:
  summary: Environments, site features
tags: [Environments]
---

import DocCardList from '@theme/DocCardList';

This section covers site-wide configuration: environments, access, metadata, redirects, indexing and the sitemap.

## Configuration overview

| Setting | Managed in | Activation |
|---|---|---|
| Access, content source, CDN, response headers | Site tools at [tools.aem.live](https://tools.aem.live/) | Immediate, on save |
| Metadata, redirects, placeholders | Sheets, next to your content | Preview, then publish the sheet |
| Query index and sitemap | Site tools, or files in the repository for Universal Editor | Save, or merge to `main`, then reindex |

A **sheet** is a spreadsheet that EDS turns into data.

**Responsibility:** a site administrator changes the settings, a developer sets up the index and sitemap, and authors maintain the sheets.

## Prerequisites

- The code and content are connected. See [Connect the site](../connect-the-site/index.md).
- At least one person has the administrator role for the site.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The purpose of each environment is documented.
- [ ] At least two people are site administrators.
- [ ] The `metadata` and `redirects` sheets exist and are published.
- [ ] `/query-index.json` lists your published pages.
- [ ] `/sitemap.xml` uses the production domain.
