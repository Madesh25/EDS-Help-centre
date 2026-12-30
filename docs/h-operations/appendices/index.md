---
title: 23. Appendices
sidebar_position: 6
description: Reference for commands, URLs, tools and templates.
sidebar_custom_props:
  summary: Commands, links
tags: [Commands, References]
---

## Commands

Run these in the repository folder.

| Command | Purpose |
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

## URLs

| URL | Content |
|---|---|
| `http://localhost:3000` | Local development site |
| `https://<branch>--<repo>--<owner>.aem.page` | One branch, with previewed content |
| `https://main--<repo>--<owner>.aem.page` | Preview |
| `https://main--<repo>--<owner>.aem.live` | Live |
| Any page with `.plain.html` added | Its raw HTML |
| `/query-index.json` | The list of published pages |
| `/metadata.json`, `/redirects.json`, `/placeholders.json` | The sheets, as data |
| `/sitemap.xml`, `/robots.txt` | What search engines read |

## Tools

| Tool | Purpose |
|---|---|
| [tools.aem.live](https://tools.aem.live/) | Site access, settings, index and sitemap |
| [da.live](https://da.live/) | Document Authoring |
| [AEM Code Sync](https://github.com/apps/aem-code-sync) | Code synchronisation from GitHub |
| [Cloud Manager](https://my.cloudmanager.adobe.com/) | Code synchronisation from Azure DevOps, domains and CDN pipelines |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Performance measurement |
| [Google Search Console](https://search.google.com/search-console) | Search visibility and indexing |
| [Adobe status](https://status.adobe.com/) | Adobe service status |

## Checklists and templates in this SOP

| Item | Location |
|---|---|
| Reviewer checklist | [Review and merge](../../e-development/release/review-and-merge.md#reviewer-check-the-change) |
| Release note | [Release a change](../../e-development/release/release-a-change.md#record-the-release) |
| Approval message | [Approve and schedule](../../f-content/publishing/approve-and-schedule.md#request-approval) |
| Quality checklist | [Quality checks](../../g-cdn-and-go-live/go-live/quality-checks.md) |
| Go or no-go questions | [Launch plan](../../g-cdn-and-go-live/go-live/launch-day.md#go-or-no-go-decision) |
| Defect report | [Report a defect](../incidents/handle-an-incident.md#report-a-defect) |
| Change request | [Submit a change request](../change-control/index.md#submit-a-change-request) |
| Azure pipeline and branch policies | [CI/CD with Azure DevOps](../../c-azure-devops-and-github/ci-cd/azure-devops.md) |
| GitHub workflow and ruleset | [CI/CD with GitHub](../../c-azure-devops-and-github/ci-cd/github.md) |
| Definition of done | [Change control](../change-control/index.md#definition-of-done) |
| Audit findings log and report | [Record the results](../project-audit/record-the-results.md) |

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
