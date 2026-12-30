---
title: Audit EDS and the CDN
sidebar_position: 4
description: Checks for site settings, shared content, domain, certificate and cache invalidation.
tags: [Audit, CDN, Environments]
---

**Outcome:** the status of the EDS site configuration and production domain is recorded.

## Site configuration

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Site administrators | [tools.aem.live](https://tools.aem.live/): user admin | At least two named people have the **Admin** role | [Manage user access](../../d-eds-configuration/site-configuration/site-settings.md#manage-user-access) |
| Content source | `https://main--<repo>--<owner>.aem.page` | Project content is displayed, not Adobe's sample | [Connect the content source](../../d-eds-configuration/connect-the-site/connect-the-content-source.md) |
| Header and footer | The same page | Both are displayed | [Publish a fragment](../../f-content/publishing/publish-shared-content.md#publish-a-fragment) |
| Metadata and redirects | `/metadata.json`, `/redirects.json` | Both contain the project's rows | [Page metadata](../../d-eds-configuration/site-configuration/metadata.md) |
| Query index and sitemap | `/query-index.json`, `/sitemap.xml` | Published pages are listed, and the sitemap uses the production domain | [Query index and sitemap](../../d-eds-configuration/site-configuration/query-index-and-sitemap.md) |
| Settings record | The project's private workspace | A copy of the settings exists, without tokens | [Maintain a configuration record](../../d-eds-configuration/site-configuration/site-settings.md#maintain-a-configuration-record) |

<Figure caption="Two administrators, and the AEM technical account as Config Admin. Illustration.">

![Illustration of a user list with two administrators, an approver, an author and the AEM technical account as Config Admin](./img/eds-users.png)

</Figure>

<Figure caption="Sample content on the preview site means that the content source or home page is incomplete.">

![Adobe's boilerplate sample home page, with placeholder text and a blue banner](../../d-eds-configuration/connect-the-site/img/new-site.png)

</Figure>

<Figure caption="The query index lists published pages only. Illustration.">

![Illustration of query-index.json, listing the home page and a products page](./img/eds-index.png)

</Figure>

## Domain and CDN

The Cloud Manager locations apply to the Adobe-managed CDN. For another CDN, check the same items in its own console.

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Domain | Cloud Manager: **Domain Settings** | Every domain is **Verified** | [Add your domain](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md#1-add-your-domain) |
| Certificate | **SSL Certificates** | The certificate is **Valid**, and covers every domain | [Add the certificate](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md#2-add-the-certificate) |
| Domain mapping | **Domain Mappings** | The status is **Deployed** | [Connect the domain](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md#3-connect-the-domain-to-the-site) |
| Push invalidation | A test page, changed and published | The production domain shows the change within two minutes | [Turn on push invalidation](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md#4-turn-on-push-invalidation), or [the Cloudflare procedure](../../g-cdn-and-go-live/cdn/cloudflare-protection-and-caching.md#configure-cache-invalidation) |
| Domain redirects | `http://`, and the domain without `www` | Both lead to the main `https://` address | [CDN validation](../../g-cdn-and-go-live/cdn/test-the-cdn.md) |

<Figure caption="Both domains are verified. Illustration.">

![Illustration of Domain Settings in Cloud Manager, with two verified domains](./img/cm-domains.png)

</Figure>

<Figure caption="The certificate is valid and covers both domains. Illustration.">

![Illustration of SSL Certificates in Cloud Manager, with one valid certificate that covers both domains](./img/cm-certs.png)

</Figure>

<Figure caption="The domain mapping is deployed. Illustration.">

![Illustration of Domain Mappings in Cloud Manager, with the domain mapped to the example site and deployed](./img/cm-mappings.png)

</Figure>

## Verification

Open the same page on `.aem.page`, `.aem.live` and the production domain. All three display it. If one does not, see [Isolate the fault](../incidents/handle-an-incident.md#3-isolate-the-fault).

## Next step

[Audit the website and content](./website-and-content.md)
