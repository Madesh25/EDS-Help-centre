---
title: Set up the CDN
sidebar_position: 2
description: What a CDN does, how it works with EDS, and which page to follow.
tags: [CDN, Go-live]
---

import DocCardList from '@theme/DocCardList';

A **CDN** (content delivery network) is a group of servers around the world that keep copies of your pages. Visitors get the copy that is closest to them.

You need one for your own domain, for three reasons:

- **Speed:** pages travel a shorter distance.
- **Reliability:** most visits never reach the origin, so busy days cause less trouble.
- **Control:** it is where you add the certificate, redirects and security rules.

## How it works

<Figure caption="What happens when someone opens a page.">

![One, the visitor asks for www.example.com. Two, DNS finds the nearest CDN location. Three, that location checks for a fresh copy, and sends it straight away if it has one. Four, if not, it fetches the page from the EDS live site and keeps a copy.](./img/request-flow.svg)

</Figure>

| Word | Meaning |
|---|---|
| **PoP** (point of presence) | One of the CDN's locations |
| **Origin** | Where the CDN fetches pages from. For EDS, it is `main--<site>--<org>.aem.live` |
| **Hit** and **miss** | The CDN had a fresh copy, or it had to ask the origin |
| **TTL** (time to live) | How long a copy stays fresh |
| **Purge** | Delete a stored copy before its time is up |

In EDS addresses, `<site>` is usually your repository's name, and `<org>` is its GitHub owner.

:::note[No Dispatcher for EDS pages]
If you know AEM, you may expect a Dispatcher between the CDN and the origin. Only AEM Publish uses one. EDS pages don't.
:::

## How published changes appear

The CDN would keep an old copy until its TTL ends. To avoid that, EDS tells the CDN to delete the copy when someone publishes. This is called **push invalidation**.

<Figure caption="Publishing a page clears the CDN's old copy.">

![The visitor opens www.example.com. DNS points the domain to your CDN. The CDN reads from the EDS live site. When someone publishes a page, EDS tells the CDN to clear the old copy.](./img/cdn-path.svg)

</Figure>

## Follow these pages in order

1. [Choose a CDN](./choose-a-cdn.md).
2. Set it up: [Adobe-managed](./adobe-managed-cdn.md), or [Cloudflare](./cloudflare.md) and then [Cloudflare protection and caching](./cloudflare-protection-and-caching.md).
3. [Test the CDN](./test-the-cdn.md) before you send visitors to it.

**Who does this:** the network team, with a developer. Allow at least two weeks, because certificates and DNS changes often need approval.

<DocCardList />
