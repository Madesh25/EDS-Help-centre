---
title: "Step 7: Go live"
sidebar_position: 8
description: What it takes to move the site to your own domain.
tags: [Getting started, Go-live, CDN]
---

**Result:** you know what has to happen before visitors can use `www.example.com`.

You can skip this step if you are only learning. For a real launch, involve whoever manages your domain and your content delivery network (CDN), because some settings affect the whole company.

## Before launch

- [ ] Every page, the navigation, the footer and all sheets are **published**, not just previewed.
- [ ] Old addresses that will change have redirects.
- [ ] The site has been tested on phones, with a keyboard and in the main browsers.
- [ ] Mobile pages score close to 100 in [PageSpeed Insights](https://pagespeed.web.dev/).
- [ ] No test pages are published, and no secrets are in the code.
- [ ] Someone is named to watch the site on launch day.

## Connect your domain

1. **Choose the CDN.** Use the one included with AEM as a Cloud Service, or your own: Akamai, Cloudflare, Fastly or CloudFront.
2. **Point it at the live site.** The origin is `main--<repo>--<owner>.aem.live`. Always use `main`.
3. **Set the required request headers.** For your own CDN, these are:

   | Header | Value |
   |---|---|
   | `X-Forwarded-Host` | Your production domain, such as `www.example.com` |
   | `X-Push-Invalidation` | `enabled` |

4. **Set up push invalidation**, so that published changes appear straight away. You add your CDN's details to the site configuration.
5. **Test on a stage domain first.** Change a page, publish it, and check that the change appears.
6. **Install the certificate** for your domain, so that `https` works.
7. **Change the DNS records** to point your domain at the CDN.

Each CDN has its own settings. Follow Adobe's guide for yours: [Set up your own CDN](https://www.aem.live/docs/byo-cdn-setup) or [Adobe-managed CDN](https://www.aem.live/docs/byo-cdn-adobe-managed).

## Straight after launch

1. Open the main pages on the real domain, on a phone and on a computer.
2. Send a test through every form.
3. Check that analytics receives data.
4. Open `/robots.txt` and `/sitemap.xml`, then submit the sitemap to search engines.
5. Watch for "page not found" errors for the first few days and add missing redirects.

If something breaks, revert the pull request that caused it. For a content problem, restore the page and publish it again.

## What next?

| You want to | Go to |
|---|---|
| Understand the platform properly | [Solution overview](../a-foundation/solution-overview/index.md) |
| Plan a real project | [Prerequisites](../a-foundation/prerequisites/index.md) |
| Set up a repository for a team | [Code repository](../b-platform-setup/code-repository/index.md) |
| Look up a word | [Key terms](../a-foundation/document-control/key-terms.md) |
