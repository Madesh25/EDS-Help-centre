---
title: CDN validation
sidebar_position: 5
description: Functional, caching, redirect and security tests for the CDN.
tags: [CDN, Go-live, Quality assurance]
---

**Outcome:** pages, caching, redirects and security are validated on the CDN.

Run the tests on a test domain, such as `stage.example.com`, and repeat them on the production domain immediately after launch. Restrict access to the test domain to prevent indexing.

## Inspect the response headers

In a terminal:

```bash
curl -I https://stage.example.com/
```

In PowerShell, use `curl.exe` instead of `curl`. You can also press `F12` in the browser, open the **Network** tab, refresh and select the first item.

| Header | Meaning |
|---|---|
| `HTTP/2 200` | The page works |
| `cf-cache-status: HIT` (Cloudflare) or `x-cache: HIT` | The answer came from a stored copy. `MISS` is expected on the first request. Repeat the request. |
| No `x-robots-tag: noindex` | Search engines may list the page. **On production, this header must not be there.** |
| Your own security headers | The rules are working |

## Checklist

**Pages**

- [ ] The home page and one page of each type open over `https`, without a warning.
- [ ] `http://` leads to `https://`.
- [ ] Images, videos and forms work.
- [ ] A page that does not exist shows your own error page.

**Addresses**

- [ ] An old address redirects to the correct page.
- [ ] On production, `example.com` leads to `www.example.com`, on the same page.
- [ ] A link with tracking, such as `/?utm_source=test`, still opens the page.

**Publishing**

- [ ] Change a page and publish it. The new version appears within a minute or two.
- [ ] Change the footer and publish it. It appears on several pages.
- [ ] Unpublish a test page. It shows "page not found".

If push invalidation is off for the test domain, test these three immediately after the launch.

**Protection**

- [ ] Draft pages do not open.
- [ ] If the live site is protected, `.aem.live` shows 401, and your domain works without a password.

Record who tested each part, and when. You need this for the [go or no-go meeting](../go-live/launch-day.md#go-or-no-go-decision).

## Troubleshooting

First, open the same page on `.aem.live`. If the problem is there too, it is not the CDN. If you protected `.aem.live`, use the command with the token from [Protect the live site](./cloudflare-protection-and-caching.md#protect-the-live-site).

| Symptom | Likely cause | Resolution |
|---|---|---|
| Old content after publishing | Push invalidation is not working | Check the `X-Push-Invalidation` header, then the CDN details in the site configuration |
| 401 or 403 | The token is missing, or a security rule blocked you | Check the token, then the CDN's security log |
| 404 on every page | Wrong origin | Check the spelling, including both double hyphens |
| A certificate warning | The certificate does not cover this name, or is not active yet | Check the names on the certificate |
| Too many redirects | Conflicting redirect rules | Turn off redirect rules one at a time |
| `noindex` on production | The CDN passes on the header that hides `.aem.live` | Remove `X-Robots-Tag` in the CDN |
| Every answer is a `MISS` | The CDN is not storing pages | Check the cache rule, and that the CDN follows the origin's caching time |

## Next step

[Quality checks](../go-live/quality-checks.md)
