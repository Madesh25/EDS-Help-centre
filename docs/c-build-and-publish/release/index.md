---
title: 10. Release
sidebar_position: 2
description: Review, merge and release a change safely, and undo it if something goes wrong.
sidebar_custom_props:
  summary: Deploy, rollback
tags: [Release]
---

import DocCardList from '@theme/DocCardList';

On Edge Delivery Services (EDS) there is no deployment pipeline or release window. A release is two separate actions:

- **Code** goes live when its pull request is merged into `main`.
- **Content** goes live when an author publishes it.

<Figure caption="Release the code first, then publish the content that uses it.">

![Code goes live when a reviewed pull request is merged to main. After a check, content goes live when a previewed page is published. Both arrive on the live site and then your own domain.](./img/code-then-content.svg)

</Figure>

This section covers everyday releases. For the first launch on your own domain, see [Go-live](../../d-govern-and-launch/go-live/index.md).

## Who does what

| Role | Responsibility |
|---|---|
| Developer | Opens the pull request and fixes review comments |
| Reviewer | Reads the code and tests it on the preview site |
| Product owner | Approves the release |
| Release manager | Coordinates code and content, keeps the release note and leads any rollback |
| Content author | Publishes the content |

On a small team, one person can hold several roles. The reviewer must still be someone other than the developer.

## Before you start

- `main` is protected. See [Protect main](../../b-platform-setup/code-repository/branches.md#protect-main).
- AEM Code Sync is working, so each branch has its own preview address. See [Check the connection](../../b-platform-setup/repo-link/check-the-connection.md).

If you have never merged a change on EDS, do [Step 5 of the beginner's guide](../../start-here/step-5-review-and-merge.md) first.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The pull request has passing checks and an approval.
- [ ] The code went live before the content that uses it.
- [ ] The live site was checked after the merge and again after publishing.
- [ ] The release note is written.
- [ ] Someone other than the developer knows how to roll back.
