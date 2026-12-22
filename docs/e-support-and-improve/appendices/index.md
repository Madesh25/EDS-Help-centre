---
title: 20. Appendices
sidebar_position: 4
description: Commands, addresses, tools and links in one place.
sidebar_custom_props:
  summary: Commands, links
tags: [Commands, References]
---

## Commands

Run these in the repository folder.

| Command | What it does |
|---|---|
| `npm install` | Installs the project's tools |
| `aem up` | Starts the site at `http://localhost:3000` |
| `aem up --html-folder drafts` | Also shows test pages from the `drafts` folder |
| `aem up --port 3001` | Uses another port |
| `aem up --print-index` | Prints what the index would store for each page, for projects with a `helix-query.yaml` file |
| `npm run lint` | Checks the code |
| `npm run lint:fix` | Corrects what it can automatically |
| `npm run build:json` | Universal Editor: rebuilds the combined field files |
| `curl <address>.plain.html` | Shows the raw HTML of a page. In PowerShell, use `curl.exe`. |

## Addresses

| Address | What it shows |
|---|---|
| `http://localhost:3000` | The site on your computer |
| `https://<branch>--<repo>--<owner>.aem.page` | One branch, with previewed content |
| `https://main--<repo>--<owner>.aem.page` | Preview |
| `https://main--<repo>--<owner>.aem.live` | Live |
| Any page with `.plain.html` added | Its raw HTML |
| `/query-index.json` | The list of published pages |
| `/metadata.json`, `/redirects.json`, `/placeholders.json` | The sheets, as data |
| `/sitemap.xml`, `/robots.txt` | What search engines read |

## Tools

| Tool | Use it to |
|---|---|
| [tools.aem.live](https://tools.aem.live/) | Change access, settings, index and sitemap |
| [da.live](https://da.live/) | Write in Document Authoring |
| [AEM Code Sync](https://github.com/apps/aem-code-sync) | Connect a GitHub repository |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Measure speed |
| [Google Search Console](https://search.google.com/search-console) | See how Google finds your site |
| [Adobe status](https://status.adobe.com/) | Check whether Adobe has a problem |

## Checklists and templates in this SOP

| You need | Go to |
|---|---|
| Reviewer checklist | [Review and merge](../../c-build-and-publish/release/review-and-merge.md#reviewer-check-the-change) |
| Release note | [Release a change](../../c-build-and-publish/release/release-a-change.md#write-a-release-note) |
| Approval message | [Approve and schedule](../../c-build-and-publish/publishing/approve-and-schedule.md#ask-for-approval) |
| Quality checklist | [Quality checks](../../d-govern-and-launch/go-live/quality-checks.md) |
| Go or no-go questions | [Launch day](../../d-govern-and-launch/go-live/launch-day.md#decide-go-or-no-go) |
| Defect report | [Report a problem](../incidents/handle-an-incident.md#report-a-problem) |
| Change request | [Ask for a change](../change-control/index.md#ask-for-a-change) |
| Definition of done | [Change control](../change-control/index.md#definition-of-done) |

## Adobe's documentation

- [All EDS documentation](https://www.aem.live/docs/)
- [Developer tutorial](https://www.aem.live/developer/tutorial)
- [Anatomy of a project](https://www.aem.live/developer/anatomy-of-a-project)
- [Markup, sections and blocks](https://www.aem.live/developer/markup-sections-blocks)
- [Block Collection](https://www.aem.live/developer/block-collection)
- [Content modelling for Universal Editor](https://www.aem.live/developer/component-model-definitions)
- [David's Model](https://www.aem.live/docs/davidsmodel)
- [Keeping it 100: performance](https://www.aem.live/developer/keeping-it-100)
- [Go-live checklist](https://www.aem.live/docs/go-live-checklist)
