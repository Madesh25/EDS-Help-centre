---
title: 7. CI/CD
sidebar_position: 2
description: Continuous integration and delivery for EDS, with GitHub or Azure DevOps.
sidebar_custom_props:
  summary: GitHub, Azure DevOps
tags: [CI/CD, GitHub, Azure DevOps]
---

import DocCardList from '@theme/DocCardList';

**Continuous integration (CI)** validates every change automatically. **Continuous delivery (CD)** releases approved changes to the live site.

<Figure caption="The CI/CD process is the same on both platforms.">

![A push to a feature branch starts the automated checks and creates a branch preview. Code review follows. After approval, the merge to main synchronises the code to the live site. A failed check or rejected review blocks the merge.](./img/cicd-process.svg)

</Figure>

## Characteristics of CI/CD on EDS

- **No build artefact.** EDS serves the repository files directly. The CI pipeline validates code but does not package it.
- **Deployment by synchronisation.** Each push is synchronised to EDS. Feature branches are deployed to a preview URL, and `main` is deployed to the live site.
- **The merge is the release.** Branch protection and quality gates on `main` are therefore the principal release controls.
- **Content is excluded.** Authors publish content independently. See [Publishing](../../f-content/publishing/index.md).

## Platform comparison

| Capability | GitHub | Azure DevOps |
|---|---|---|
| Code synchronisation to EDS | AEM Code Sync app | Cloud Manager, or a GitHub mirror |
| CI pipeline | GitHub Actions, included in the boilerplate | Azure Pipelines, configured by the project |
| Pull request validation | Required status checks | Build validation policy |
| Protection of `main` | Repository ruleset | Branch policies |
| Secret storage | Actions secrets | Secret pipeline variables or Azure Key Vault |
| Additional requirement | None | A Cloud Manager program, or a GitHub repository for the mirror |

## Platform selection

Run CI/CD on the platform that hosts the code:

- **Azure DevOps:** the code, pull requests and pipelines remain in Azure DevOps. Synchronisation to EDS requires Cloud Manager or a GitHub mirror.
- **GitHub:** the code, pull requests and workflows remain in GitHub. Synchronisation to EDS uses the AEM Code Sync app.

| Platform | Procedure |
|---|---|
| GitHub | [CI/CD with GitHub](./github.md), then [Quality gates](./quality-gates.md) |
| Azure DevOps | [CI/CD with Azure DevOps](./azure-devops.md), then [Quality gates](./quality-gates.md) |

:::note[CDN configuration pipeline]
Projects on the Adobe-managed CDN also use a Cloud Manager pipeline to deploy `config/cdn.yaml`. This pipeline is separate from the site code. See [Adobe-managed CDN](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md).
:::

**Responsibility:** the tech lead owns the pipeline and branch protection. A site administrator completes the EDS configuration.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] A push to a feature branch updates its preview URL.
- [ ] The CI pipeline runs on every pull request.
- [ ] A failed check blocks the merge.
- [ ] Direct pushes to `main` are rejected.
- [ ] Tokens are stored as secrets, with an owner and an expiry date.
- [ ] A rollback has been tested.
