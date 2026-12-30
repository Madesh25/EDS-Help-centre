---
title: 1. Introduction
sidebar_position: 1
description: Purpose, scope, structure and revision history of this SOP.
sidebar_custom_props:
  summary: Scope, structure, key terms
tags: [SOP, Scope]
---

This standard operating procedure (SOP) describes a repeatable way to build, run and change a website on AEM Edge Delivery Services (EDS).

It defines:

- the platform architecture: where content and code are stored, and how pages are delivered
- project roles and responsibilities
- the path of a change from requirement to production
- standards and checklists for performance, accessibility, authoring and release quality

## Structure

The sections follow the order in which a project is delivered. For a new project, complete them in sequence. For an existing site, go directly to the relevant section.

<Figure caption="The eight parts of the SOP, in delivery order.">

![Overview, AEM, Azure DevOps and GitHub, EDS configuration, development, content, CDN and go-live, then operations](./img/sop-order.svg)

</Figure>

| Part | Result |
|---|---|
| A. Overview | The architecture is understood, and the project is planned |
| [B. AEM](../../b-aem/adobe-setup/index.md) | Adobe accounts, environments and the authoring approach are ready |
| [C. Azure DevOps and GitHub](../../c-azure-devops-and-github/code-repository/index.md) | The repository exists, and changes are checked automatically |
| [D. EDS configuration](../../d-eds-configuration/connect-the-site/index.md) | A preview site shows the project's content and code |
| [E. Development](../../e-development/block-development/index.md) | Blocks are built, reviewed and released |
| [F. Content](../../f-content/content-authoring/index.md) | Pages are written, approved and published |
| [G. CDN and go-live](../../g-cdn-and-go-live/security/index.md) | The site is live on the production domain |
| [H. Operations](../../h-operations/monitoring/index.md) | The site is monitored, supported and improved |

Where a procedure depends on the authoring approach or the source control platform, select the matching tab. The selection applies to all pages.

## Scope

- Setting up the Adobe account, AEM environments and code repository
- Connecting and configuring a new EDS site
- Designing content models, building blocks and styling pages
- Authoring, previewing and publishing content
- Analytics, testing, launch on a custom domain, monitoring and rollback

## Out of scope

- Contracts and licensing of Adobe products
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
| 1.5 | 30 December 2026 | Project audit section added. Appendices renumbered. |
| 1.4 | 24 December 2026 | Architecture reorganised in reading order, with a complete picture. |
| 1.3 | 24 December 2026 | Enterprise reference architecture added. |
| 1.2 | 24 December 2026 | Sections rearranged in delivery order. Adobe, AEM and source control account setup added. |
| 1.1 | 23 December 2026 | CI/CD section added for GitHub and Azure DevOps. Azure DevOps steps added to setup, review and rollback procedures. Editorial revision. |
| 1.0 | 22 December 2026 | First public version |

Review the SOP after each major release. To suggest a change, open a pull request.
