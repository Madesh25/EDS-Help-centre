---
title: Architecture
sidebar_position: 2
description: Platform components, storage and delivery flow.
tags: [Architecture, AEM Code Sync, CDN]
---

EDS receives content, code and configuration through independent routes. Each is held in a separate store, called a bus, and combined when a page is requested.

<Figure caption="Authors, developers and administrators each have their own route into Edge Delivery Services.">

![Authors publish to the content and media buses, developers push to the code bus through code synchronisation, and administrators change settings in the config bus. Edge Delivery serves a preview site and a live site. Your CDN sits between the live site and visitors.](./img/architecture.svg)

</Figure>

## Delivery routes

| Route | Flow |
|---|---|
| **Content** | Author → authoring tool → preview or publish → EDS |
| **Code** | Developer → Git branch → code synchronisation → EDS branch URL. An approved pull request releases it to `main`. |
| **Visitor** | Browser → your CDN → EDS live site |

## Storage

| Store | Contents | Managed by |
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
| Production | `https://www.example.com` | The live site on the production domain |

## Design principles

- **Independent release cycles.** Publishing content requires no code release, and releasing code requires no content freeze.
- **Branch environments.** Every branch has a dedicated URL, which removes the need for test servers.
- **Edge performance.** Pre-rendered HTML is served from the nearest location.

:::warning[Code and content are released independently]
Merging code does not publish content, and publishing content does not release code. Release code first, then publish the content that uses it.
:::

## Related sections

[Reference architecture](./reference-architecture/index.md) shows EDS with an existing website, a customer-managed CDN and business APIs.

## References

- [Architecture](https://www.aem.live/docs/architecture), in Adobe's documentation
