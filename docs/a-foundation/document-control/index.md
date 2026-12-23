---
title: 1. Document control
sidebar_position: 1
description: What this SOP covers, who it is for, and how it is kept up to date.
sidebar_custom_props:
  summary: Purpose, key terms
tags: [SOP, Scope]
---

This standard operating procedure (SOP) describes a repeatable way to build, run and change a website on AEM Edge Delivery Services (EDS).

It defines:

- the platform architecture: where content and code are stored, and how pages are delivered
- project roles and responsibilities
- the path of a change from requirement to production
- standards and checklists for performance, accessibility, authoring and release quality

For a complete implementation example, see the [quick start](../../getting-started/index.md).

## Scope

- Setting up a new EDS project
- Designing content models, building blocks and styling pages
- Authoring, previewing and publishing content
- Analytics, testing, launch on a custom domain, monitoring and rollback

## Out of scope

- Licensing and provisioning of Adobe products
- Setting up analytics reports and the marketing tools themselves
- Back-end services that a site may call, such as form processing and APIs

## Placeholders

| Placeholder | Value |
|---|---|
| `<owner>` | EDS organisation. On GitHub, the organisation or user name. |
| `<repo>` | EDS site. On GitHub, the repository name. |
| `<branch>` | Branch name |
| `example.com` | Production domain |

## Revision history

| Version | Date | Change |
|---|---|---|
| 1.1 | 23 December 2026 | CI/CD section added for GitHub and Azure DevOps. Azure DevOps steps added to setup, review and rollback procedures. Editorial revision. |
| 1.0 | 22 December 2026 | First public version |

Review the SOP after each major release. To suggest a change, open a pull request.
