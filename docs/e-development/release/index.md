---
title: 11. Release
sidebar_position: 2
description: Review, merge, release and rollback of code and content.
sidebar_custom_props:
  summary: Deploy, rollback
tags: [Release]
---

import DocCardList from '@theme/DocCardList';

An Edge Delivery Services (EDS) release consists of two independent actions:

- **Code** goes live when its pull request is merged into `main`.
- **Content** goes live when an author publishes it.

<Figure caption="Release the code first, then publish the content that uses it.">

![Code goes live when a reviewed pull request is merged to main. After a check, content goes live when a previewed page is published. Both arrive on the live site and then the production domain.](./img/code-then-content.svg)

</Figure>

Automated checks and code deployment are described in [CI/CD](../../c-azure-devops-and-github/ci-cd/index.md).

This section covers routine releases. For the first launch on the production domain, see [Go-live](../../g-cdn-and-go-live/go-live/index.md).

## Responsibilities

| Role | Responsibility |
|---|---|
| Developer | Opens the pull request and fixes review comments |
| Reviewer | Reads the code and tests it on the preview site |
| Product owner | Approves the release |
| Release manager | Coordinates code and content, keeps the release note and leads any rollback |
| Content author | Publishes the content |

One person can hold several roles, but the reviewer must not be the developer of the change.

## Prerequisites

- `main` is protected. See [Protect main](../../c-azure-devops-and-github/code-repository/branches.md#protect-main).
- Code synchronisation is active, and each branch has a preview URL. See [Verify the connection](../../d-eds-configuration/connect-the-site/check-the-connection.md).

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The pull request has passing checks and an approval.
- [ ] The code went live before the content that uses it.
- [ ] The live site was checked after the merge and again after publishing.
- [ ] The release note is written.
- [ ] A second team member is able to perform a rollback.
