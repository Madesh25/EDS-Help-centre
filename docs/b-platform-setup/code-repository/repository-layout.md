---
title: Repository layout
sidebar_position: 2
description: What each folder and file is for, and which ones to leave alone.
tags: [Repository, Blocks]
---

Both boilerplates share the same basic layout. Universal Editor projects add files that describe the fields authors fill in.

<Figure caption="What you edit, what you leave alone, and what only Universal Editor projects have.">

![Edit blocks, scripts.js, styles, fonts, icons, head.html and .hlxignore. Leave aem.js and the three combined component files alone. Universal Editor projects also have block and shared field models, which build the combined files.](./img/repository-map.svg)

</Figure>

## Folders and files

| Folder or file | What it holds |
|---|---|
| `blocks/<name>/` | One folder per block: `<name>.js` builds the markup and `<name>.css` styles it. |
| `scripts/aem.js` | The core EDS library. **Do not edit.** |
| `scripts/scripts.js` | Page decoration and the loading order for the whole site. |
| `styles/styles.css` | Critical styles needed for the first section of the page. |
| `styles/lazy-styles.css` | Styles that can load later. |
| `styles/fonts.css`, `fonts/` | Font definitions and web font files. |
| `icons/` | SVG icons, which authors insert as `:icon-name:`. |
| `head.html` | Content added to the head of every page: scripts, styles and the security policy. |
| `404.html` | The "page not found" page. |
| `.hlxignore` | Files that must not be served publicly. |

### Late-loading scripts

Analytics, tag managers and chat widgets must load after the page is ready. The file for them depends on your boilerplate:

| Boilerplate | File | When it loads |
|---|---|---|
| Universal Editor | `scripts/delayed.js` | About three seconds after the page loads |
| Document-based | `scripts/consented.js` | After `scripts/consent-check.js` confirms the visitor's consent |

:::note[Replace the sample consent check]
`consent-check.js` is only a stand-in: it declines consent by default. Connect it to your real consent tool before launch. Older document-based projects may still use `delayed.js`.
:::

### Universal Editor projects only

| Folder or file | What it holds |
|---|---|
| `blocks/<name>/_<name>.json` | The block's definition, fields and filters. Edit this one. |
| `models/` | Shared field models, such as text, image and page. |
| `component-definition.json`, `component-models.json`, `component-filters.json` | Combined files built from the ones above. **Do not edit by hand.** |

After changing a model, run `npm run build:json`. The boilerplate also does this when you commit a changed model file.

:::danger[Leave aem.js alone]
`scripts/aem.js` is replaced when you upgrade, so your changes would be lost. Put site-wide code in `scripts/scripts.js` instead.
:::

## What visitors can see

EDS can serve any file in the repository to the public, unless `.hlxignore` excludes it.

- Never commit passwords, API keys or tokens. `.hlxignore` does not make them safe.
- Add internal notes, test files and tool configuration to `.hlxignore`.
- Optimise every image and icon before you commit it.

Keep the lines that came with the boilerplate and add your own below them. For example, to exclude local test pages and internal notes:

```text title=".hlxignore"
drafts/*
notes/*
```
