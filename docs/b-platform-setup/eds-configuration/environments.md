---
title: Environments
sidebar_position: 1
description: The five places your site can be seen, and what each one shows.
tags: [Environments, Preview]
---

EDS has no servers to set up. Every branch gets its own web address, and each address shows a different mix of code and content.

<Figure caption="Which code and which content each environment shows.">

![Local shows the code on your computer with previewed content. Branch preview shows one branch with previewed content. Preview shows main with previewed content. Live and production show main with published content.](./img/environments.svg)

</Figure>

## Addresses

| Environment | Address | Use it for |
|---|---|---|
| Local | `http://localhost:3000` | Building, including code you haven't committed |
| Branch preview | `https://<branch>--<repo>--<owner>.aem.page` | Testing and reviewing one branch |
| Preview | `https://main--<repo>--<owner>.aem.page` | Checking content before it is published |
| Live | `https://main--<repo>--<owner>.aem.live` | The source your CDN reads from |
| Production | `https://www.example.com` | Visitors, on your own domain |

## Three rules

1. **Give visitors the production address only.** `.aem.page` and `.aem.live` addresses are for the team. EDS tells search engines to ignore them.
2. **Don't treat preview as private.** Anyone with the address can open it, unless you [protect the site](./site-settings.md#protect-the-site).
3. **All branches share the same content.** A branch changes the code, not the pages. To test content for an unfinished feature, use a separate test page and don't publish it.

## Do you need a separate stage site?

Most teams don't. Branch previews cover code testing, and preview covers content checks. Consider one if you must rehearse CDN or domain changes, or your company requires it.

## Check it worked

Open the preview and live addresses for your home page. Both should show your site. If the live one says "page not found", the page hasn't been published yet.
