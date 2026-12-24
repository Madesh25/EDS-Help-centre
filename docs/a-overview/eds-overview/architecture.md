---
title: Architecture
sidebar_position: 2
description: The complete EDS architecture, followed by each part in order, from content and code to the visitor's browser.
tags: [Architecture, AEM Code Sync, CDN]
---

Three things enter EDS by separate routes: **content**, **code** and **settings**. EDS combines them into a website, and the CDN delivers it to visitors.

## The complete picture

<Figure caption="The complete EDS architecture. The numbers match the sections below.">

![Authors publish content, developers release code from Git and administrators manage settings. EDS stores them in the content, code and config buses, and combines them into a preview site and a live site. The CDN protects and caches the live site for visitors. An existing website and business APIs can share the same CDN. A strip below shows how the page loads in the browser.](./img/complete-architecture.svg)

</Figure>

Read the sections in order. Each one explains one part of the picture.

| | Part | Result |
|---|---|---|
| 1 | [Content](#1-content) | Pages and images are stored in EDS |
| 2 | [Code](#2-code) | Approved blocks and styles are stored in EDS |
| 3 | [Settings](#3-settings) | EDS knows the content source, access rules and CDN |
| 4 | [Preview and live sites](#4-preview-and-live-sites) | The three are combined into a website |
| 5 | [CDN](#5-cdn) | The website is available on your domain |
| 6 | [Browser](#6-browser) | The visitor sees the finished page |

EDS keeps content, code and settings in separate stores. Each store is called a **bus**.

## 1. Content

<Figure caption="Preview and publish are two separate actions.">

![An author writes in the authoring tool. Selecting Preview stores a previewed copy for checking. Selecting Publish stores a published copy for visitors. Both are in the content and media bus.](./img/step-1-content.svg)

</Figure>

1. The author writes the page in Universal Editor, Document Authoring, Word or Google Docs.
2. **Preview** stores a copy in EDS for checking. Visitors cannot see it on the production domain.
3. **Publish** stores the copy that visitors see.

Pages, sheets and redirects are kept in the **content bus**. Images and videos are kept in the **media bus**, where each file is stored once.

**Key point:** EDS serves its own stored copy. A change in the authoring tool has no effect on the site until it is previewed or published.

## 2. Code

<Figure caption="Code reaches production only through a reviewed pull request.">

![A developer pushes a feature branch, which has its own preview address. A pull request runs automated checks and a review. The approved change is merged to main. The code bus holds one copy for each branch.](./img/step-2-code.svg)

</Figure>

1. The developer pushes a branch to Azure DevOps or GitHub.
2. The code is synchronised to the **code bus**, and the branch receives its own preview address.
3. A pull request runs the checks and records the approval.
4. The merge to `main` releases the code.

The code bus holds JavaScript, CSS, icons and fonts.

**Key point:** there is no build or deployment step. The merge to `main` is the release.

## 3. Settings

<Figure caption="The site configuration connects the other parts.">

![An administrator uses the site tools at tools.aem.live. The config bus stores the content source, access, headers and CDN details.](./img/step-3-settings.svg)

</Figure>

The **config bus** holds the settings of each site: where its content comes from, who can publish, the response headers, and which CDN to notify when a page changes.

**Key point:** settings are neither content nor code. They change rarely, and an administrator manages them. See [Site settings](../../d-eds-configuration/site-configuration/site-settings.md).

## 4. Preview and live sites

<Figure caption="Both sites run the same code. Only the content differs.">

![The preview site combines previewed content with the code on main. The live site combines published content with the code on main. The settings apply to both sites.](./img/step-4-sites.svg)

</Figure>

| Site | Address | Content | Used by |
|---|---|---|---|
| Preview | `https://main--<repo>--<owner>.aem.page` | Previewed | Authors and approvers |
| Live | `https://main--<repo>--<owner>.aem.live` | Published | Your CDN |

**Key point:** a feature branch has the same two addresses, with the branch name in place of `main`. New code can therefore be tested with real content before release.

## 5. CDN

<Figure caption="The CDN answers from its stored copy whenever it can.">

![The visitor requests a page from the CDN. If the CDN has no stored copy, it requests the page from the EDS live site and stores it. It then returns the page to the visitor.](./img/step-5-cdn.svg)

</Figure>

1. The visitor opens a page on the production domain, such as `https://www.example.com`.
2. The CDN applies its security rules and looks for a stored copy.
3. If it has no copy, it requests the page from the live site and stores it.

When an author publishes a page, EDS asks the CDN to remove the old copy. This is called **push invalidation**, and requires one-time configuration. See [CDN](../../g-cdn-and-go-live/cdn/index.md).

**Key point:** visitors use your domain only. The `.aem.live` address is for the CDN.

## 6. Browser

<Figure caption="The page loads in phases, with the most important content first.">

![The HTML arrives first. The eager phase loads the first section and main image. The lazy phase loads the header, footer and remaining blocks. The delayed phase loads analytics and marketing scripts.](./img/step-6-browser.svg)

</Figure>

EDS sends simple HTML. In the browser, the JavaScript and CSS of each block turn it into the finished design.

**Key point:** the first screen does not wait for the rest of the page. See [Page loading sequence](./page-loading.md).

## Example: a page with a new block

The following example uses every part of the architecture:

| | Action | Part |
|---|---|---|
| 1 | A developer builds an `offers` block on a branch and tests it on the branch address. | Code |
| 2 | The pull request is approved and merged. The block is now available, but no page uses it. | Code |
| 3 | An author creates `/offers`, adds the block and selects **Preview**. | Content |
| 4 | An approver checks the page on `.aem.page`. | Preview site |
| 5 | The author selects **Publish**. | Content, live site |
| 6 | EDS tells the CDN to remove any old copy of `/offers`. | Settings, CDN |
| 7 | A visitor opens `https://www.example.com/offers` and sees the new block. | CDN, browser |

:::warning[Code and content are released independently]
Merging code does not publish content, and publishing content does not release code. Release code first, then publish the content that uses it.
:::

## Locate a problem

The architecture also shows where to look when a change does not appear:

| Symptom | Part to check |
|---|---|
| The page is not on `.aem.page` | Content: the page has not been previewed. |
| It is on `.aem.page`, but not on `.aem.live` | Content: the page has not been published. |
| It is on `.aem.live`, but not on the production domain | CDN: an old copy, or a routing rule. |
| The text is correct, but the design is not | Code: the change is not on `main`, or the block has an error. |

## Next step

[Page loading sequence](./page-loading.md)

## References

- [Architecture](https://www.aem.live/docs/architecture), in Adobe's documentation
