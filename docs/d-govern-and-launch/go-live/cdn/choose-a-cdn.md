---
title: CDN selection
sidebar_position: 1
description: Comparison of Adobe-managed, customer-managed and multi-CDN options.
tags: [CDN, Architecture]
---

**Outcome:** the CDN and its owner are agreed.

<Figure caption="The main difference is who runs the CDN.">

![With the Adobe-managed CDN, Adobe runs the CDN, which reads from the EDS live site, and from AEM Publish through Dispatcher if you also have older AEM pages. With a customer-managed CDN, such as Cloudflare, your team runs it, and it reads from the EDS live site with the agreed headers.](./img/cdn-options.svg)

</Figure>

## Comparison

| | Adobe-managed | Customer-managed |
|---|---|---|
| **Examples** | Included with AEM as a Cloud Service | Cloudflare, Akamai, Fastly, CloudFront |
| **Who runs it** | Adobe | Your team |
| **Where you set it up** | Cloud Manager | The CDN's own website |
| **Rules** | A file called `cdn.yaml` | The CDN's own rules and code |
| **Certificate** | Adobe can provide and renew it | You or the CDN's supplier |
| **Advantages** | Fewer components and a single supplier | Full control, including your own code and existing security tools |
| **Considerations** | Limited to the rules that Adobe supports | DNS, code, rules and keys must be kept consistent, and Adobe has no access to the configuration |

**Recommendation:** use the Adobe-managed CDN where it is included in the contract, unless company policy mandates another CDN.

`cdn.yaml` works only with the Adobe-managed CDN. It has no effect on your own.

## Requirements for a customer-managed CDN

The following settings are required on every CDN:

| Setting | Value |
|---|---|
| Origin | `main--<site>--<org>.aem.live` |
| `Host` header and SNI | The same as the origin. SNI is the name used to set up the secure connection. |
| `X-Forwarded-Host` header | Your domain, such as `www.example.com` |
| `X-BYO-CDN-Type` header | The CDN's name, such as `cloudflare` |
| `X-Push-Invalidation` header | `enabled` |
| `Authorization` header | `token <site token>`, only if the live site is protected |
| Caching time | Follow the origin. Do not set your own. |
| Query strings | Send them to the origin, and store a separate copy for each |
| Response headers to remove | `Age` and `X-Robots-Tag`. If you keep the second one, search engines ignore your site. |

Adobe has a guide for each CDN: [set up a customer-managed CDN](https://www.aem.live/docs/byo-cdn-setup). For Cloudflare, Adobe's worker does most of this for you.

:::note[AEM Publish has different rules]
If the same CDN also serves older pages from AEM Publish, that origin needs a secret `X-AEM-Edge-Key` header, and the CDN must remove any other `X-Forwarded-*` headers that visitors send. EDS does not use the edge key. See [Adobe's guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/cdn).
:::

## Multi-CDN configurations

A single CDN is sufficient for most sites. A second CDN provides resilience against a supplier outage.

<Figure caption="Failover keeps a second CDN ready. Load sharing uses both all the time.">

![On the left, failover: DNS sends all visitors to CDN A, and to CDN B only if A fails. On the right, load sharing: DNS sends some visitors to CDN A and the others to CDN B. Both read from the EDS live site.](./img/multiple-cdns.svg)

</Figure>

| Pattern | How it works | Choose it when |
|---|---|---|
| **Failover** (active-passive) | One CDN serves everyone. The other takes over if it fails. | A standby is required |
| **Load sharing** (active-active) | Both serve visitors, divided by country, path or share of traffic. | The site serves a very large audience in several regions |

A multi-CDN configuration requires:

- every rule, header and certificate being kept the same in both
- a service that checks both CDNs and changes the DNS
- clearing both when someone publishes. The site configuration describes one production CDN, so ask Adobe how to clear the second.
- testing the change-over regularly. 

## Next step

- [Adobe-managed CDN](./adobe-managed-cdn.md)
- [Cloudflare](./cloudflare.md)
