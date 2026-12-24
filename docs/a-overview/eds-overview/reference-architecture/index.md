---
title: Reference architecture
sidebar_position: 3
description: EDS in an enterprise landscape, with an existing AEM platform, a customer-managed CDN and business APIs.
tags: [Architecture, CDN, Migration]
---

import DocCardList from '@theme/DocCardList';

This reference architecture shows how EDS fits into an enterprise that already has a website, a CDN and business systems. It is a common pattern for regulated organisations that migrate in stages. Adapt it to the project, and omit the components that do not apply.

For the internal structure of EDS, see [Architecture](../architecture.md).

<Figure caption="The enterprise landscape: one public domain, three delivery platforms.">

![Five layers. Visitors open www.example.com. The CDN and WAF protect the traffic, and path routing sends it to the existing AEM platform, EDS or the API platform. Authors publish to EDS from AEM author, and developers synchronise code from Git. Administration tools and shared services support all layers.](./img/enterprise-architecture.svg)

</Figure>

## Layers

| | Layer | Purpose | Owner |
|---|---|---|---|
| 1 | **Channels** | Visitors use one public domain, whichever platform serves the page. | Product owner |
| 2 | **Edge** | The CDN secures the traffic, and selects the platform for each URL. | Network team |
| 3 | **Delivery platforms** | EDS serves new and migrated pages. The existing AEM platform serves the remaining pages. The API platform serves data. | Platform teams |
| 4 | **Content and code** | Authors publish from AEM. Developers release from Git. | Content lead, tech lead |
| 5 | **Administration and shared services** | Users, licences, site settings, identity, monitoring and audit | Site administrators, operations |

## Design principles

1. **One entry point.** All public traffic enters through the CDN. No platform is reachable by another route.
2. **One domain.** The page and its API calls share an origin, so the browser needs no cross-origin configuration.
3. **Stepwise migration.** Pages move to EDS one path at a time. Each move is a routing change, and can be reversed.
4. **Separate lifecycles.** Code and content are released independently.
5. **EDS holds no business data.** It delivers pages and code. Personal and transactional data stays on the API platform.
6. **One source of record.** The Git repository owns the code, and the production AEM author owns the content.

## Path routing during a migration

<Figure caption="The CDN selects the origin from the path of each request.">

![The CDN sends /services/* to the API platform, paths such as /blogs/*, /blocks/* and /scripts/* to the EDS live site, and all other paths to the existing AEM platform.](./img/path-routing.svg)

</Figure>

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

### Procedure

1. List every path that the existing platform uses. Confirm that none of them is in the table above. Resolve conflicts before the migration, for example an existing `/scripts` folder.
2. Configure the EDS origin with the [required headers](../../../g-cdn-and-go-live/cdn/choose-a-cdn.md#requirements-for-a-customer-managed-cdn). In Cloudflare, add one [worker route](../../../g-cdn-and-go-live/cdn/cloudflare.md#6-configure-the-route) for each EDS path instead of `/*`. An Origin Rule alone changes the origin, but does not add the EDS headers.
3. Test the rules on a stage domain, with one migrated page and one existing page.
4. Move one low-risk folder to production, and monitor it before continuing.

**Expected result:** a migrated page and an existing page both open on the same domain, with their own styles and no console errors.

### Shared files

Some files exist once per domain, so one platform must own them:

| File | Recommendation |
|---|---|
| `/robots.txt` | Serve it from one platform. List the sitemaps of both. |
| `/sitemap.xml` | Use a sitemap index that refers to one sitemap for each platform. |
| Redirects | The EDS redirects sheet applies only to paths routed to EDS. Manage the others in the CDN or on the existing platform. |
| "Not found" page | Unknown paths show the page of the default platform. Align the design of both. |
| Header and footer | Both platforms need the same navigation. Name an owner who updates both. |

## Topics in this section

<DocCardList />

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A migrated page opens without styles | `/styles/*`, `/scripts/*` or `/blocks/*` still go to the existing platform. |
| Images are missing on root pages only | Add `/media_*` to the EDS paths. |
| The header or footer is missing | Route the `nav` and `footer` paths to EDS, and confirm that both are published. |
| A published change does not appear | Confirm the push invalidation settings. See [CDN validation](../../../g-cdn-and-go-live/cdn/test-the-cdn.md). |
| A migrated page still shows the previous design | The path rule is missing or is overridden by another rule, or the CDN holds a cached copy. |

## References

- [Architecture](https://www.aem.live/docs/architecture), in Adobe's documentation
- [Set up a customer-managed CDN](https://www.aem.live/docs/byo-cdn-setup), in Adobe's documentation
