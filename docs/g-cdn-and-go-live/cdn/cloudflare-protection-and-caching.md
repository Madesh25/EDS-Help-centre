---
title: Cloudflare protection and caching
sidebar_position: 4
description: Cache configuration, origin protection and security rules.
tags: [CDN, Security, Access]
---

**Outcome:** published changes propagate promptly, and the live site is accessible only through the production domain.

Finish [Cloudflare](./cloudflare.md) first. The commands on this page need an admin token for your EDS site. See [Adobe's guide to the configuration service](https://www.aem.live/docs/config-service-setup). On Windows, run them in Git Bash.

:::warning[Record the current settings]
These commands change the live configuration immediately and cannot be undone. See [Maintain a configuration record](../../d-eds-configuration/site-configuration/site-settings.md#maintain-a-configuration-record).
:::

## Set up caching

EDS sends a caching time with every page. Cloudflare only needs to follow it.

1. In your domain, open **Caching > Cache Rules**, and select **Create rule**.
2. Match **Hostname equals** `www.example.com`.
3. Set these values, then deploy:

   | Setting | Value |
   |---|---|
   | Cache eligibility | **Eligible for cache** |
   | Edge TTL | Follow the origin |
   | Browser TTL | **Respect origin TTL** |

Leave **Caching Level** as it is. By default, Cloudflare does not store HTML pages. This rule and Adobe's worker both tell it to.

You do not need special rules for drafts or for Adobe's own measurements. The worker already handles them.

## Configure cache invalidation

**For production**, turn on push invalidation:

1. In Cloudflare, create an API token that can only clear the cache, for this domain only.
2. Copy the **Zone ID** from the domain's overview page.
3. Send both to EDS:

   ```bash
   curl -X POST "https://admin.hlx.page/config/<org>/sites/<site>/cdn.json" \
     -H "content-type: application/json" \
     -H "x-auth-token: <admin-token>" \
     --data '{
       "prod": {
         "host": "www.example.com",
         "type": "cloudflare",
         "plan": "enterprise",
         "zoneId": "<zone-id>",
         "apiToken": "<cloudflare-api-token>"
       }
     }'
   ```

   For `plan`, use your own: `free`, `pro`, `business` or `enterprise`.

4. Check that `PUSH_INVALIDATION` in the worker is `enabled`.
5. Change a page, publish it, and verify it on the production domain.

On plans other than Enterprise, EDS cannot clear pages by group. Test a change to the header or footer as well as to one page, and clear the cache yourself if it does not appear.

:::danger[Push invalidation is required in production]
With `disabled`, EDS does not clear Cloudflare when someone publishes. It also makes the site slower, because Cloudflare must ask EDS more often. Use it only for test domains.
:::

**For a test domain**, clear the cache by hand: **Caching > Configuration > Purge Cache**. Clear single addresses when you can. **Purge Everything** makes the whole site slower for a short time.

## Protect the live site

Origin protection blocks direct access to `.aem.live`, so that all traffic passes through the security rules on the production domain.

It is optional. EDS already keeps `.aem.live` out of search results.

**Follow this sequence.** If you protect the site before Cloudflare has the token, production shows an error to every visitor.

1. **Create a site token:**

   ```bash
   curl -X POST "https://admin.hlx.page/config/<org>/sites/<site>/secrets.json" \
     -H "x-auth-token: <admin-token>"
   ```

   The reply has an `id` and a `value`. Save both in your company's password manager. The value is the token, and it is a secret.

2. **Give the token to Cloudflare.** Add the value to the worker as a **Secret** called `ORIGIN_AUTHENTICATION`, and deploy.
3. **Check** that your domain still opens.
4. **Using Universal Editor?** Add the same token in AEM, in your site's Edge Delivery Services configuration, on the **Authentication** tab. See [Adobe's guide for AEM authoring](https://www.aem.live/developer/authentication-setup-site-for-aem-authoring).
5. **Protect the live site,** using the `id`, not the value:

   ```bash
   curl -X POST "https://admin.hlx.page/config/<org>/sites/<site>/access/live.json" \
     -H "content-type: application/json" \
     -H "x-auth-token: <admin-token>" \
     --data '{ "allow": [], "secretId": ["<id>"] }'
   ```

   | To protect | End the address with |
   |---|---|
   | Only `.aem.live` | `access/live.json` |
   | Only `.aem.page` | `access/preview.json` |
   | Both | `access/site.json` |

   An empty `allow` list means that only the token works. If you protect preview, add your authors' email addresses to `allow`, or they cannot check their pages.

6. **Test it:**

   ```bash
   curl -I "https://main--<site>--<org>.aem.live/"
   ```

   The expected response is **401**. Repeat the request with the token:

   ```bash
   curl -I "https://main--<site>--<org>.aem.live/" -H "authorization: token <value>"
   ```

   The expected response is **200**.

7. **Open the production domain** in a private window. It should work without a password.

## Add security rules

A **WAF** (web application firewall) blocks harmful requests before they reach your site. In Cloudflare, open **Security > Security rules**. Recommended baseline rules:

| Rule | When | Action |
|---|---|---|
| Block drafts | Hostname equals `www.example.com`, and the path contains `/drafts/` | Block |
| Allow only normal requests | Hostname equals `www.example.com`, and the method is not `GET`, `HEAD`, `OPTIONS` or `POST` | Block |

The worker already blocks drafts. The rule is a second layer, in case someone changes the worker.

Agree the following with the security team:

- Cloudflare's managed rules, which block known attacks
- a limit on how many requests one visitor can send, especially to forms
- bot protection. Test it with care, because it can block search engines and Adobe's services.

After each change, check your pages and forms, then look at **Security > Events** for real visitors who were blocked.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Every visitor sees 401 | Remove the protection, or correct `ORIGIN_AUTHENTICATION`. It needs the value, not the `id`. |
| Published changes do not appear | Check that `PUSH_INVALIDATION` is `enabled`, then the zone ID and API token. |
| Authors cannot open preview | You protected both sites. Add the authors to `allow`. |
| Universal Editor shows 401 | Add the token in AEM, as in step 4. |
| A form stopped working | Look in **Security > Events** for the rule that blocked it. |

## Next step

[CDN validation](./test-the-cdn.md)
