---
title: Cloudflare
sidebar_position: 3
description: Cloudflare configuration with Adobe's production worker.
tags: [CDN, Go-live]
---

**Outcome:** the domain serves the EDS site through Cloudflare.

A **worker** is code that Cloudflare runs for each request. Adobe provides one that sends the request to the right EDS site, with the right headers.

<Figure caption="What happens to each request in Cloudflare.">

![The visitor's request reaches a proxied DNS record, passes the security rules and goes to the worker. The worker adds the headers and the token. It answers from the cache if it can, or from the EDS live site.](./img/cloudflare-path.svg)

</Figure>

If you use a customer-managed CDN, you do not need to add a domain, certificate, `cdn.yaml` or pipeline in Cloud Manager.

## Prerequisites

- [ ] A Cloudflare account owned by the company rather than an individual.
- [ ] Access to the **registrar**, the company that manages the domain registration.
- [ ] A list of every DNS record you have now, including the ones for email.
- [ ] The address of your live site: `main--<site>--<org>.aem.live`. It opens in a browser.
- [ ] You know your plan. Only the **Enterprise** plan can clear groups of pages when you publish.

Validate the configuration on a test domain, such as `stage.example.com`, before applying it to production.

## 1. Add your domain

Skip this step if Cloudflare already manages your domain.

1. In Cloudflare, select **Add domain** and enter `example.com`.
2. Cloudflare copies your DNS records. **Compare them with your own list**, and add any that are missing.
3. Cloudflare shows two **nameservers**. These are the servers that hold your DNS records. At your registrar, replace the current ones with these.

**Expected result:** the domain as **Active**. It can take up to a day.

:::danger[This change moves all DNS records]
If a record is missing, email and other services can stop working. Ask your network team to check the list before you change the nameservers.
:::

## 2. Add the DNS record

1. Open **DNS > Records**, and select **Add record**.
2. Enter:

   | Field | Value |
   |---|---|
   | Type | `CNAME` |
   | Name | `stage` for a test, or `www` |
   | Target | `main--<site>--<org>.aem.live` |
   | Proxy status | **Proxied** (orange cloud) |

3. Save it.

With **DNS only** (grey cloud), visitors skip Cloudflare, so the worker never runs.

If `www` already shows your old site, leave it until [launch day](../go-live/launch-day.md).

## 3. Configure TLS

1. Open **SSL/TLS**, and set the encryption mode to **Full (strict)**.
2. Under **Edge Certificates**, check that a certificate is **Active** for your domain.
3. Turn on **Always Use HTTPS**.

Cloudflare's free certificate covers `example.com` and names such as `www.example.com`. It does not cover a second level, such as `a.b.example.com`.

Do not use **Flexible**. It leaves part of the journey without protection, and can cause endless redirects.

## 4. Create the worker

1. Open **Workers & Pages**, and create a worker. Name it, for example, `aem-worker`.
2. Select **Edit code**, and delete the sample.
3. Paste the contents of [Adobe's worker file, `src/index.mjs`](https://github.com/adobe/aem-cloudflare-prod-worker/blob/main/src/index.mjs).
4. Select **Deploy**.

The worker also blocks `/drafts/`, removes query strings that EDS does not use, and removes the header that hides `.aem.live` from search engines.

Developers can deploy it from the command line instead. See the [README](https://github.com/adobe/aem-cloudflare-prod-worker). Command-line deployment is recommended, because changes are version-controlled.

## 5. Add the settings

In the worker, open **Settings > Variables and secrets**, and add:

| Name | Type | Value |
|---|---|---|
| `ORIGIN_HOSTNAME` | Text | `main--<site>--<org>.aem.live` |
| `PUSH_INVALIDATION` | Text | `enabled` for production, `disabled` for test domains |
| `ORIGIN_AUTHENTICATION` | **Secret** | The site token, only if you [protect the live site](./cloudflare-protection-and-caching.md#protect-the-live-site) |

Then deploy again.

## 6. Configure the route

1. In your domain, open **Workers Routes**, and select **Add route**.
2. Enter the route `stage.example.com/*`, and choose your worker.
3. Save it. Add `www.example.com/*` when you are ready to launch.

Do not use `*.example.com/*`. It would show your site on every subdomain, including ones that belong to other services.

**Disable the `workers.dev` URL.** Cloudflare also gives the worker an address that ends in `workers.dev`. It is a second public copy of your site, which search engines could find. Turn it off in the worker's domain settings.

If only part of the site has moved to EDS, add one route for each EDS path instead. See [Path routing during a migration](../../a-overview/eds-overview/reference-architecture/index.md#path-routing-during-a-migration).

## Verification

- [ ] `https://stage.example.com` shows your site, with a valid certificate.
- [ ] `https://stage.example.com/drafts/` shows "Not Found".
- [ ] The `workers.dev` address no longer opens.

## Several sites on one Cloudflare account

The recommended configuration is **one worker for each site**, each with its own settings and route.

You can also use one worker for two sites. Adobe's code does not do this, so you must change it. Add a second variable, such as `ORIGIN_HOSTNAME_EDS`, and replace this line:

```js
url.hostname = env.ORIGIN_HOSTNAME;
```

with this:

```js
url.hostname = url.hostname === 'shop.example.com'
  ? env.ORIGIN_HOSTNAME_EDS
  : env.ORIGIN_HOSTNAME;
```

Then add a DNS record and a route for `shop.example.com`. The worker sends the same token to both sites, so if they have different tokens, use two workers. Reapply the change after each update of Adobe's code.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| "Invalid ORIGIN_HOSTNAME" | The value must start with `main--` and end with `.aem.live`, without `https://`. |
| The site opens, but the worker's rules do not apply | Check the route, and that the DNS record is **Proxied**. |
| Error 401 | The live site is protected, and the token is missing or wrong. |
| Too many redirects | Set the encryption mode to **Full (strict)**. |
| Scripts fail only on this domain | Turn off Cloudflare features that rewrite pages, such as Rocket Loader. |

## Next step

[Cloudflare protection and caching](./cloudflare-protection-and-caching.md)
