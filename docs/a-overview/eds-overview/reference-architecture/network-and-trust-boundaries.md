---
title: Network and trust boundaries
sidebar_position: 2
description: Network zones, permitted connections and security controls for a hybrid EDS platform.
tags: [Architecture, Security, CDN]
---

A **trust boundary** is a point where traffic passes between areas with different owners or levels of security. Every crossing needs a control. This page shows the zones of a hybrid platform, and what may cross each boundary.

<Figure caption="Public traffic enters at the edge only, then goes to one of three separate zones.">

![The visitor reaches the edge, which applies TLS, WAF, DDoS, bot and rate controls, then path routing. EDS paths go to the Adobe cloud, existing paths to the company data centre, and /services/* to the company cloud. Authors work from the corporate network. Internal services call the downstream business systems.](./img/network-zones.svg)

</Figure>

## Zones

| Zone | Contains | Accepts traffic from |
|---|---|---|
| **Internet** | Visitors | Not applicable. All traffic from here is untrusted. |
| **Edge** | CDN, WAF, path routing and cache | The internet, over HTTPS only |
| **Adobe cloud** | EDS and the AEM author for EDS content | The edge, for EDS. Authors, for AEM. |
| **Data centre: perimeter** | Firewall, load balancer and Dispatchers | The edge only |
| **Data centre: internal** | Existing AEM author and publish, and the database | The perimeter zone and corporate network |
| **Company cloud** | API gateway and business services | The edge, for `/services/*` only |
| **Corporate network** | Content authors and administrators | Company devices |
| **Downstream** | CRM, identity and other business systems | Internal services only, never the browser |

A **Dispatcher** is the web server in front of AEM publish. It caches pages and filters requests. EDS pages do not use it.

## Request flows

| Flow | Route |
|---|---|
| **Migrated page** | Visitor → edge → EDS |
| **Existing page** | Visitor → edge → firewall and load balancer → Dispatcher → AEM publish |
| **API call** | Visitor → edge → API gateway → backend for frontend → internal services → downstream |
| **EDS content** | Author → AEM author in Adobe cloud → EDS |
| **Existing content** | Author → existing AEM author → AEM publish |

API calls start in the visitor's browser and do not pass through Adobe. EDS has no connection to the data centre or to the business systems.

## Boundary controls

| Boundary | Controls |
|---|---|
| Internet → edge | TLS 1.2 or later, WAF rules, DDoS and bot protection, rate limits |
| Edge → EDS | HTTPS, and a [site token](../../../g-cdn-and-go-live/cdn/cloudflare-protection-and-caching.md#protect-the-live-site) where the live site must not be read directly |
| Edge → data centre and company cloud | HTTPS, and a firewall that accepts the CDN only |
| Perimeter → internal zone | Firewall rules for named hosts and ports, and Dispatcher filters |
| Authors → AEM | Single sign-on with multi-factor authentication, and an IP allow list where policy requires it |
| Services → downstream | Service identities, short-lived tokens and least privilege |

### Prevent CDN bypass

The controls at the edge have no effect if an attacker can reach an origin directly.

1. Allow connections to the data centre and API platform from the CDN's published address ranges only.
2. Add a second proof, such as mutual TLS or a secret header that the CDN sets. Other customers of the same CDN use the same address ranges.
3. From an external network, open the origin address directly.

**Expected result:** the direct connection is refused.

## Logging and resilience

- Send logs from the edge, API gateway and services to one platform, with a shared request ID.
- Do not record personal data, tokens or one-time passwords in logs.
- Run at least two instances of each data centre and API component.
- Agree what visitors see if one platform fails. EDS pages can stay available while the data centre or APIs are offline, provided that each block handles a failed call.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| An existing page returns 502 or 504 | The firewall does not accept the CDN addresses, or the origin is unavailable. |
| Existing pages redirect to an internal host name | The origin does not receive the public host name. Pass it in `X-Forwarded-Host`, and check the Dispatcher settings. |
| All visitors appear to have one IP address | The load balancer or application logs the CDN address. Read the visitor address from the header that the CDN sets, and trust it only from the CDN. |
| EDS returns 401 | The site token is missing or has expired. |

## Section checklist

- [ ] Every crossing between zones has an owner and a documented control.
- [ ] No origin can be reached without the CDN.
- [ ] The network and security teams have approved the diagram for the project.
- [ ] Failure of each platform has been tested.

## Next step

[API integration](./api-integration.md)
