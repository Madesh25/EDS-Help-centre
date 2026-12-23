---
title: "7. Go-live preparation"
sidebar_position: 8
description: Requirements for moving the site to a production domain.
tags: [Getting started, Go-live, CDN]
---

**Outcome:** the requirements for serving the site on `www.example.com` are identified.

Involve the teams that manage the domain and the content delivery network (CDN) early, because some settings affect the wider organisation.

## Pre-launch checklist

- [ ] Every page, the navigation, the footer and all sheets are **published**, not just previewed.
- [ ] Redirects are in place for all changed URLs.
- [ ] The site has been tested on phones, with a keyboard and in the main browsers.
- [ ] Mobile pages score close to 100 in [PageSpeed Insights](https://pagespeed.web.dev/).
- [ ] No test pages are published, and no secrets are in the code.
- [ ] An owner for launch-day monitoring is assigned.

## Domain and CDN configuration

1. **Choose the CDN.** Use the one included with AEM as a Cloud Service, or your own: Akamai, Cloudflare, Fastly or CloudFront.
2. **Point it at the live site.** The origin is `main--<repo>--<owner>.aem.live`. Always use `main`.
3. **Set the required request headers.** For a customer-managed CDN, these are:

   | Header | Value |
   |---|---|
   | `X-Forwarded-Host` | Your production domain, such as `www.example.com` |
   | `X-Push-Invalidation` | `enabled` |

4. **Set up push invalidation**, so that published changes appear immediately. You add your CDN's details to the site configuration.
5. **Test on a stage domain first.** Change a page, publish it, and check that the change appears.
6. **Install the certificate** for your domain, so that `https` works.
7. **Change the DNS records** to point your domain at the CDN.

For the detailed procedure, see [CDN configuration](../d-govern-and-launch/go-live/cdn/index.md).

## Post-launch validation

1. Open the main pages on the production domain, on mobile and desktop devices.
2. Submit a test through every form.
3. Check that analytics receives data.
4. Open `/robots.txt` and `/sitemap.xml`, then submit the sitemap to search engines.
5. Monitor 404 errors for the first few days and add missing redirects.

To reverse a faulty release, see [Roll back a change](../c-build-and-publish/release/roll-back.md).

## Related sections

| Topic | Section |
|---|---|
| Platform architecture | [Solution overview](../a-foundation/solution-overview/index.md) |
| Project planning | [Prerequisites](../a-foundation/prerequisites/index.md) |
| Repository governance | [Code repository](../b-platform-setup/code-repository/index.md) |
| Terminology | [Key terms](../a-foundation/document-control/key-terms.md) |
