---
title: Environments
sidebar_position: 1
description: Environment URLs, purpose and usage rules.
tags: [Environments, Preview]
---

EDS environments are provisioned automatically. Each URL represents a specific combination of code and content.

<Figure caption="Which code and which content each environment shows.">

![Local shows the local code with previewed content. Branch preview shows one branch with previewed content. Preview shows main with previewed content. Live and production show main with published content.](./img/environments.svg)

</Figure>

## Environment URLs

| Environment | URL | Purpose |
|---|---|---|
| Local | `http://localhost:3000` | Development, including uncommitted code |
| Branch preview | `https://<branch>--<repo>--<owner>.aem.page` | Testing and reviewing one branch |
| Preview | `https://main--<repo>--<owner>.aem.page` | Checking content before it is published |
| Live | `https://main--<repo>--<owner>.aem.live` | The source your CDN reads from |
| Production | `https://www.example.com` | Visitors, on the production domain |

## Usage rules

1. **Share only the production URL externally.** `.aem.page` and `.aem.live` are internal URLs and are excluded from search engines.
2. **Preview is not private.** It is accessible to anyone with the URL, unless [site protection is enabled](./site-settings.md#protect-the-site).
3. **All branches share the same content.** A branch changes the code, not the pages. To test content for an unfinished feature, use a separate test page and do not publish it.

## Separate stage site

A stage site is not normally required. Branch previews cover code testing, and the preview site covers content validation. A stage site is appropriate for rehearsing CDN or domain changes, or where company policy requires one. See [One codebase, several sites](../../a-overview/eds-overview/reference-architecture/delivery-lifecycles.md#one-codebase-several-sites).

## Verification

Open the preview and live addresses for your home page. Both display the site. A 404 response on the live URL indicates that the page has not been published.
