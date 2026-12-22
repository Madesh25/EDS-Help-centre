---
title: Choose a CDN
sidebar_position: 1
description: Compare the Adobe-managed CDN, your own CDN, and using more than one.
tags: [CDN, Architecture]
---

**Result:** you know which CDN you will use, and who will look after it.

<Figure caption="The main difference is who runs the CDN.">

![With the Adobe-managed CDN, Adobe runs the CDN, which reads from the EDS live site, and from AEM Publish through Dispatcher if you also have older AEM pages. With your own CDN, such as Cloudflare, your team runs it, and it reads from the EDS live site with the agreed headers.](./img/cdn-options.svg)

</Figure>

## Compare the options

| | Adobe-managed | Your own CDN |
|---|---|---|
| **Examples** | Included with AEM as a Cloud Service | Cloudflare, Akamai, Fastly, CloudFront |
| **Who runs it** | Adobe | Your team |
| **Where you set it up** | Cloud Manager | The CDN's own website |
| **Rules** | A file called `cdn.yaml` | The CDN's own rules and code |
| **Certificate** | Adobe can provide and renew it | You or the CDN's supplier |
| **Good because** | Fewer parts to look after, and one supplier to call | Full control, including your own code and existing security tools |
| **Watch out for** | You can only use the rules that Adobe supports | DNS, code, rules and keys must all stay in step, and Adobe can't see or fix your settings |

**Our suggestion:** use the Adobe-managed CDN if you have it, unless your company already has a CDN that it must use. Check your contract, because it isn't part of every plan.

`cdn.yaml` works only with the Adobe-managed CDN. It has no effect on your own.

## What your own CDN must do

Every CDN has different screens, but they all need the same settings:

| Setting | Value |
|---|---|
| Origin | `main--<site>--<org>.aem.live` |
| `Host` header and SNI | The same as the origin. SNI is the name used to set up the secure connection. |
| `X-Forwarded-Host` header | Your domain, such as `www.example.com` |
| `X-BYO-CDN-Type` header | The CDN's name, such as `cloudflare` |
| `X-Push-Invalidation` header | `enabled` |
| `Authorization` header | `token <site token>`, only if the live site is protected |
| Caching time | Follow the origin. Don't set your own. |
| Query strings | Send them to the origin, and store a separate copy for each |
| Response headers to remove | `Age` and `X-Robots-Tag`. If you keep the second one, search engines ignore your site. |

Adobe has a guide for each CDN: [set up your own CDN](https://www.aem.live/docs/byo-cdn-setup). For Cloudflare, Adobe's worker does most of this for you.

:::note[AEM Publish has different rules]
If the same CDN also serves older pages from AEM Publish, that origin needs a secret `X-AEM-Edge-Key` header, and the CDN must remove any other `X-Forwarded-*` headers that visitors send. EDS doesn't use the edge key. See [Adobe's guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/cdn).
:::

## Do you need more than one CDN?

Most sites don't. Some large companies use two, so that the site stays up if one supplier has a problem.

<Figure caption="Failover keeps a second CDN ready. Load sharing uses both all the time.">

![On the left, failover: DNS sends all visitors to CDN A, and to CDN B only if A fails. On the right, load sharing: DNS sends some visitors to CDN A and the others to CDN B. Both read from the EDS live site.](./img/multiple-cdns.svg)

</Figure>

| Pattern | How it works | Choose it when |
|---|---|---|
| **Failover** (active-passive) | One CDN serves everyone. The other takes over if it fails. | You need a backup |
| **Load sharing** (active-active) | Both serve visitors, divided by country, path or share of traffic. | You have a very large audience in several regions |

Before you choose this, plan for:

- every rule, header and certificate being kept the same in both
- a service that checks both CDNs and changes the DNS
- clearing both when someone publishes. The site configuration describes one production CDN, so ask Adobe how to clear the second.
- testing the change-over regularly. An untested backup may not work when you need it.

## Next step

- [Adobe-managed CDN](./adobe-managed-cdn.md)
- [Cloudflare](./cloudflare.md)
