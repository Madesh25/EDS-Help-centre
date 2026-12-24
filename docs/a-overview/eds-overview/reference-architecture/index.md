---
title: Enterprise architecture
sidebar_position: 5
description: EDS in an enterprise landscape, with an existing AEM platform, a customer-managed CDN and business APIs.
tags: [Architecture, CDN, Migration]
---

This reference architecture shows how EDS fits into an enterprise that already has a website, a CDN and business systems. It is a common pattern for regulated organisations that migrate in stages. Adapt it to the project, and omit the components that do not apply.

Read [Architecture](../architecture.md) first. It explains EDS itself, which is one box in the picture below.

<Figure caption="The enterprise landscape: one public domain, three delivery platforms.">

![Five layers. Visitors open www.example.com. The CDN and WAF protect the traffic, and path routing sends it to the existing AEM platform, EDS or the API platform. Authors publish to EDS from AEM author, and developers synchronise code from Git. Administration tools and shared services support all layers.](./img/enterprise-architecture.svg)

</Figure>

## How to read the picture

1. **Start with the visitor**, at the top. Every request goes to one domain.
2. **Follow it to the edge.** The CDN checks the request, then selects a platform from the path.
3. **Compare the three platforms.** Only one of them answers each request.
4. **Continue to the bottom half.** It shows how content and code reach EDS before any visitor arrives.
5. **Finish with the shared services**, which support every layer.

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

## Topics, in reading order

| | Topic | Explains |
|---|---|---|
| 1 | [Path routing](./path-routing.md) | How one domain serves two websites and the APIs |
| 2 | [Network and trust boundaries](./network-and-trust-boundaries.md) | Where each component runs, and what may connect to it |
| 3 | [API integration](./api-integration.md) | How a block calls business services |
| 4 | [Code and content lifecycles](./delivery-lifecycles.md) | How changes are approved and released |

## References

- [Architecture](https://www.aem.live/docs/architecture), in Adobe's documentation
