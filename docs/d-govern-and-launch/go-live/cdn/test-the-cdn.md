---
title: Test the CDN
sidebar_position: 5
description: Check every part of the CDN before visitors use it.
tags: [CDN, Go-live, Quality assurance]
---

**Result:** you know that pages, caching, redirects and security work on your CDN.

Do this on a test domain, such as `stage.example.com`, then again on the real one straight after the launch. Limit the test domain to your company, so that search engines don't find it.

## See what the CDN sends

In a terminal:

```bash
curl -I https://stage.example.com/
```

In PowerShell, use `curl.exe` instead of `curl`. You can also press `F12` in the browser, open the **Network** tab, refresh and select the first item.

| Look for | What it means |
|---|---|
| `HTTP/2 200` | The page works |
| `cf-cache-status: HIT` (Cloudflare) or `x-cache: HIT` | The answer came from a stored copy. `MISS` is normal the first time, so try again. |
| No `x-robots-tag: noindex` | Search engines may list the page. **On production, this header must not be there.** |
| Your own security headers | The rules are working |

## Checklist

**Pages**

- [ ] The home page and one page of each type open over `https`, without a warning.
- [ ] `http://` leads to `https://`.
- [ ] Images, videos and forms work.
- [ ] A page that doesn't exist shows your own error page.

**Addresses**

- [ ] An old address leads to the right new page.
- [ ] On production, `example.com` leads to `www.example.com`, on the same page.
- [ ] A link with tracking, such as `/?utm_source=test`, still opens the page.

**Publishing**

- [ ] Change a page and publish it. The new version appears within a minute or two.
- [ ] Change the footer and publish it. It appears on several pages.
- [ ] Unpublish a test page. It shows "page not found".

If push invalidation is off for the test domain, test these three straight after the launch.

**Protection**

- [ ] Draft pages don't open.
- [ ] If the live site is protected, `.aem.live` shows 401, and your domain works without a password.

Record who tested each part, and when. You need this for the [go or no-go meeting](../launch-day.md#decide-go-or-no-go).

## If something is wrong

First, open the same page on `.aem.live`. If the problem is there too, it isn't the CDN. If you protected `.aem.live`, use the command with the token from [Protect the live site](./cloudflare-protection-and-caching.md#protect-the-live-site).

| What you see | Likely cause | What to do |
|---|---|---|
| Old content after publishing | Push invalidation isn't working | Check the `X-Push-Invalidation` header, then the CDN details in the site configuration |
| 401 or 403 | The token is missing, or a security rule blocked you | Check the token, then the CDN's security log |
| 404 on every page | Wrong origin | Check the spelling, including both double hyphens |
| A certificate warning | The certificate doesn't cover this name, or isn't active yet | Check the names on the certificate |
| Too many redirects | Two rules send visitors back and forth | Turn off redirect rules one at a time |
| `noindex` on production | The CDN passes on the header that hides `.aem.live` | Remove `X-Robots-Tag` in the CDN |
| Every answer is a `MISS` | The CDN isn't storing pages | Check the cache rule, and that the CDN follows the origin's caching time |

## Next step

[Launch day](../launch-day.md)
