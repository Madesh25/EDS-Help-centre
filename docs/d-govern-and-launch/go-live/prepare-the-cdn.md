---
title: Prepare the CDN
sidebar_position: 2
description: Connect your CDN to EDS, and test it before visitors arrive.
tags: [CDN, Go-live]
---

A **CDN** (content delivery network) keeps copies of your pages on servers around the world. Visitors reach your domain, the CDN answers, and it fetches anything it doesn't have from the EDS live site.

<Figure caption="How a visitor reaches your site, and how a published change replaces the old copy.">

![The visitor opens www.example.com. DNS points the domain to your CDN. The CDN reads from the EDS live site. When someone publishes a page, EDS tells the CDN to clear the old copy.](./img/cdn-path.svg)

</Figure>

## Choose a CDN

| Choice | When to use it |
|---|---|
| Adobe-managed CDN | You have AEM as a Cloud Service and no CDN of your own |
| Your own: Akamai, Cloudflare, Fastly or CloudFront | Your company already uses one |

Check your plan before you start. Some lower-cost plans can't clear single pages when you publish.

## Steps

Your network team usually does these. Follow Adobe's guide for your CDN: [your own CDN](https://www.aem.live/docs/byo-cdn-setup), or [Adobe-managed](https://www.aem.live/docs/byo-cdn-adobe-managed).

1. Set the **origin**, the place the CDN reads from, to `main--<repo>--<owner>.aem.live`.
2. For your own CDN, send these headers with every request to the origin:

   | Header | Value |
   |---|---|
   | `X-Forwarded-Host` | Your production domain |
   | `X-Push-Invalidation` | `enabled` |

3. Let the CDN follow the caching times that EDS sends. Don't set your own.
4. Set up **push invalidation**, so that EDS can clear old copies when someone publishes. Add your CDN's details to the site configuration at [tools.aem.live](https://tools.aem.live/).
5. Choose one main address, such as `www.example.com`, and redirect the other, `example.com`, to it.
6. Install a certificate that covers both.
7. If the live site is protected, make the CDN send its token. See [Protect the site](../../b-platform-setup/eds-configuration/site-settings.md#protect-the-site).

## Test on a stage domain

Use an address such as `stage.example.com`, with the same CDN settings.

- [ ] Pages, images and forms work over `https`.
- [ ] Change a page and publish it. The new version appears within a minute or two.
- [ ] Unpublish a test page. It shows "page not found".
- [ ] An old address leads to its new page.
- [ ] A page that doesn't exist shows your own error page.

Keep the stage domain away from search engines and visitors, for example by limiting it to your company network.

Push invalidation can be limited to production. If changes appear slowly on stage only, check this with your network team before you look for a fault.

## If something is wrong

| What you see | What to do |
|---|---|
| Published changes take a long time to appear | Check `X-Push-Invalidation`, then the CDN details and keys in the site configuration. |
| Error 401 or 403 | The live site is protected and the CDN isn't sending the token. |
| Error 404 on every page | Check the origin's spelling, including the two double hyphens. |
| A certificate warning | The certificate doesn't cover this address, or isn't active yet. |
| Too many redirects | The CDN and EDS, or two rules, are sending visitors back and forth. |

## Next step

[Launch day](./launch-day.md)
