---
title: Path routing
sidebar_position: 1
description: Serving an existing website, EDS and business APIs from one domain during a migration.
tags: [Architecture, CDN, Migration]
---

During a migration, two websites share one domain. **Path routing** is the CDN rule set that decides which of them answers each request.

<Figure caption="The CDN selects the origin from the path of each request.">

![The CDN sends /services/* to the API platform, paths such as /blogs/*, /blocks/* and /scripts/* to the EDS live site, and all other paths to the existing AEM platform.](./img/path-routing.svg)

</Figure>

For example, `/blogs/news` goes to EDS, `/services/lead` goes to the APIs, and `/about` still goes to the existing website.

## Paths to route to EDS

EDS pages need more than their own path. Route the following to EDS:

| Path | Contents |
|---|---|
| The migrated folders, such as `/blogs` and `/blogs/*` | Pages, and the images inside those folders |
| `/blocks/*`, `/scripts/*`, `/styles/*`, `/icons/*`, `/fonts/*` | Code |
| `/media_*` | Images used by pages at the root |
| `/nav*`, `/footer*`, `/fragments/*` | Header, footer and shared content |
| `/query-index.json`, `/placeholders.json` and other sheets | Data that blocks read |
| `/.rum/*` | EDS real-user measurement |

All other paths go to the existing platform. When the last page has moved, make EDS the default and remove the old rules.

## Procedure

1. List every path that the existing platform uses. Confirm that none of them is in the table above. Resolve conflicts before the migration, for example an existing `/scripts` folder.
2. Configure the EDS origin with the [required headers](../../../g-cdn-and-go-live/cdn/choose-a-cdn.md#requirements-for-a-customer-managed-cdn). In Cloudflare, add one [worker route](../../../g-cdn-and-go-live/cdn/cloudflare.md#6-configure-the-route) for each EDS path instead of `/*`. An Origin Rule alone changes the origin, but does not add the EDS headers.
3. Test the rules on a stage domain, with one migrated page and one existing page.
4. Move one low-risk folder to production, and monitor it before continuing.

**Expected result:** a migrated page and an existing page both open on the same domain, with their own styles and no console errors.

## Shared files

Some files exist once per domain, so one platform must own them:

| File | Recommendation |
|---|---|
| `/robots.txt` | Serve it from one platform. List the sitemaps of both. |
| `/sitemap.xml` | Use a sitemap index that refers to one sitemap for each platform. |
| Redirects | The EDS redirects sheet applies only to paths routed to EDS. Manage the others in the CDN or on the existing platform. |
| "Not found" page | Unknown paths show the page of the default platform. Align the design of both. |
| Header and footer | Both platforms need the same navigation. Name an owner who updates both. |

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A migrated page opens without styles | `/styles/*`, `/scripts/*` or `/blocks/*` still go to the existing platform. |
| Images are missing on root pages only | Add `/media_*` to the EDS paths. |
| The header or footer is missing | Route the `nav` and `footer` paths to EDS, and confirm that both are published. |
| A published change does not appear | Confirm the push invalidation settings. See [CDN validation](../../../g-cdn-and-go-live/cdn/test-the-cdn.md). |
| A migrated page still shows the previous design | The path rule is missing or is overridden by another rule, or the CDN holds a cached copy. |

## Next step

[Network and trust boundaries](./network-and-trust-boundaries.md)

## References

- [Set up a customer-managed CDN](https://www.aem.live/docs/byo-cdn-setup), in Adobe's documentation
