---
title: Architecture
sidebar_position: 1
description: The parts of the platform, what each one stores, and how they connect.
tags: [Architecture, AEM Code Sync, CDN]
---

Three groups of people feed EDS, each through their own route. EDS keeps what they send in separate stores, called buses, and combines them when a page is requested.

<Figure caption="Authors, developers and administrators each have their own route into Edge Delivery Services.">

![Authors publish to the content and media buses, developers push to the code bus through AEM Code Sync, and administrators change settings in the config bus. Edge Delivery serves a preview site and a live site. Your CDN sits between the live site and visitors.](./img/architecture.svg)

</Figure>

## The three routes

| Route | How it travels |
|---|---|
| **Content** | Author → authoring tool → preview or publish → EDS |
| **Code** | Developer → Git branch → AEM Code Sync → EDS branch URL. A pull request then takes it to `main`. |
| **Visitor** | Browser → your CDN → EDS live site |

## What each store holds

| Store | What it holds | Who changes it |
|---|---|---|
| Content bus | Previewed and published pages, sheets and redirects | Authors |
| Media bus | Images and videos. Each file is stored once. | Authors, by using images in pages |
| Code bus | JavaScript, CSS, icons and fonts, with a separate environment for every branch | Developers |
| Config bus | Site settings, such as access, headers and CDN details | Administrators |

## Preview and live

| Site | Address | Shows |
|---|---|---|
| Preview | `https://main--<repo>--<owner>.aem.page` | Content that has been previewed, for review |
| Live | `https://main--<repo>--<owner>.aem.live` | Published content. Your CDN reads from here. |
| Production | `https://www.example.com` | The live site on your own domain |

## Why it is built this way

- **Authors and developers don't block each other.** Publishing a page needs no code release, and releasing code needs no content freeze.
- **Testing is simple.** Every branch has its own address, so there are no test servers to manage.
- **Pages are fast.** Visitors get ready-made HTML from a nearby server.

:::warning[Code and content go live separately]
Merging code does not publish content, and publishing content does not release code. Release code first, then publish the content that uses it.
:::

## Learn more

- [Architecture](https://www.aem.live/docs/architecture), in Adobe's documentation
