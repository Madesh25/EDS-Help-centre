---
title: "Quick start: first site delivery"
sidebar_label: Getting started
sidebar_position: 0
description: An end-to-end implementation path, from environment setup to production readiness.
tags: [Getting started]
---

This guide covers the complete delivery cycle on AEM Edge Delivery Services (EDS): environment setup, site provisioning, block development, code review, content publishing and preparation for go-live.

<Figure caption="The seven stages of the quick start.">

![Development environment, site provisioning, local development, block development, code review and merge, content publishing, and go-live preparation](./img/journey.svg)

</Figure>

## Audience

Developers and technical leads with working knowledge of HTML, CSS, JavaScript and Git. Prior experience of AEM or EDS is not required.

## Stages and deliverables

| Stage | Deliverable |
|---|---|
| [EDS fundamentals](./fundamentals.md) | Core concepts and terminology |
| [1. Development environment](./development-environment.md) | Installed toolchain and account access |
| [2. Site provisioning](./site-provisioning.md) | Repository, content source and working preview site |
| [3. Local development](./local-development.md) | Site running at `localhost:3000` |
| [4. Block development](./block-development.md) | A tested notice block |
| [5. Code review and merge](./code-review-and-merge.md) | Approved code on `main` |
| [6. Content publishing](./content-publishing.md) | A published page that uses the block |
| [7. Go-live preparation](./go-live-preparation.md) | Production readiness checklist |

## Authoring approach

Some stages differ by authoring approach. Select one approach and use the matching tab throughout.

| Approach | Requirements |
|---|---|
| **Document-based** | A Git repository and an Adobe account. Recommended for evaluation. |
| **Universal Editor** | AEM as a Cloud Service and AEM administrator support |

For project decisions, see [Choose an authoring approach](../a-foundation/solution-overview/authoring-approach.md).

:::note[Source control platform]
This quick start uses GitHub. For Azure DevOps, complete [CI/CD with Azure DevOps](../c-build-and-publish/ci-cd/azure-devops.md) in place of the repository and code connection steps in stage 2, and use Azure Repos for stage 5.
:::

For definitions, see [Key terms](../a-foundation/document-control/key-terms.md).
