---
title: Languages and multiple sites
sidebar_position: 4
description: Folder structure, translation and shared code for multilingual and multi-brand sites.
tags: [Translation, Planning]
---

This page applies to sites with more than one language or brand. Define the folder structure before launch, because later URL changes require redirects.

## Choose a structure

| Requirement | Structure | Example |
|---|---|---|
| Several languages | One folder for each language | `/en/`, `/fr/`, `/hi/` |
| Languages that differ by country | Language folders, with a country folder only where the content differs | `/en/`, `/en/au/` |
| Several brands with the same blocks | Several sites that share one code repository | `brand-one.example.com`, `brand-two.example.com` |

## Set up languages

1. Create a folder for each language.
2. Put a `nav`, a `footer` and a `placeholders` sheet in each one.
3. Load the right ones for each language:
   - Set `nav` and `footer` in the [metadata sheet](../../d-eds-configuration/site-configuration/metadata.md), such as `/fr/nav` for `/fr/**`.
   - Pass the language folder to `fetchPlaceholders`. See [Use placeholders in a block](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md#use-placeholders-in-a-block).
4. Set the page's language in `scripts/scripts.js`. The boilerplate sets `document.documentElement.lang` to `en` for every page, so change it to match the folder. Screen readers and search engines depend on it.
5. Tell search engines which pages are translations of each other, using the `hreflang` settings of the [sitemap](https://www.aem.live/developer/sitemap).

## Translate the pages

- **Document Authoring** has translation projects, which send pages to a translation service and save the results in each language folder. See [Translation projects](https://www.aem.live/docs/ew/authoring/translation-projects).
- **AEM Sites** has its own translation tools and Multi Site Manager. Ask your AEM administrator.

Machine translation requires review by a fluent speaker, particularly for prices and legal content.

## Share code between sites

One repository can serve several sites, each with its own content, settings and domain. Adobe calls this **repoless**. Changes apply to all sites that share the repository. Test each site before merging.

See [One codebase, many sites](https://www.aem.live/docs/repoless), or [the version for AEM Sites](https://www.aem.live/developer/repoless-authoring).

## Verification

- [ ] Each language has its own menu, footer and labels.
- [ ] The `<html>` tag has the right `lang` value on every language.
- [ ] The language switcher leads to the same page in the other language, not to its home page.
