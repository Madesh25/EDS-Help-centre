---
title: 16. CDN
sidebar_position: 2
description: CDN concepts, integration with EDS and configuration procedures.
sidebar_custom_props:
  summary: Adobe-managed, Cloudflare
tags: [CDN, Go-live]
---

import DocCardList from '@theme/DocCardList';

A **CDN** (content delivery network) is a distributed network of servers that cache pages close to visitors.

A CDN is required for the production domain. It provides:

- **Performance:** content is served from the nearest location.
- **Reliability:** caching reduces load on the origin during traffic peaks.
- **Control:** certificates, redirects and security rules are managed at the edge.

## How it works

<Figure caption="What happens when someone opens a page.">

![One, the visitor asks for www.example.com. Two, DNS finds the nearest CDN location. Three, that location checks for a fresh copy, and sends it immediately if it has one. Four, if not, it fetches the page from the EDS live site and keeps a copy.](./img/request-flow.svg)

</Figure>

| Term | Meaning |
|---|---|
| **PoP** (point of presence) | One of the CDN's locations |
| **Origin** | Where the CDN fetches pages from. For EDS, it is `main--<site>--<org>.aem.live` |
| **Hit** and **miss** | The CDN had a fresh copy, or it had to ask the origin |
| **TTL** (time to live) | How long a copy stays fresh |
| **Purge** | Delete a stored copy before its time is up |

In EDS addresses, `<org>` and `<site>` are the names in the EDS configuration. On GitHub, they are normally the repository owner and name.

:::note[No Dispatcher for EDS pages]
The Dispatcher applies to AEM Publish only. EDS pages are delivered without one.
:::

## Cache invalidation

When content is published, EDS instructs the CDN to remove the cached copy. This is called **push invalidation**. Without it, outdated content remains until its TTL expires.

<Figure caption="Publishing a page clears the CDN's old copy.">

![The visitor opens www.example.com. DNS points the domain to your CDN. The CDN reads from the EDS live site. When someone publishes a page, EDS tells the CDN to clear the old copy.](./img/cdn-path.svg)

</Figure>

## Procedure

1. Complete the [CDN selection](./choose-a-cdn.md).
2. Set it up: [Adobe-managed](./adobe-managed-cdn.md), or [Cloudflare](./cloudflare.md) and then [Cloudflare protection and caching](./cloudflare-protection-and-caching.md).
3. [CDN validation](./test-the-cdn.md) before launch.

**Responsibility:** the network team, with a developer. Allow at least two weeks, because certificates and DNS changes often need approval.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The CDN is selected and its owner is named.
- [ ] The domain, certificate and origin are configured on a stage domain.
- [ ] A published change appears on the stage domain without a manual purge.
- [ ] The validation tests pass.
