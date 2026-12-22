---
title: Site settings and access
sidebar_position: 2
description: Who can change the site, how to protect it, and how to change settings safely.
tags: [Access, Roles, Environments]
---

The **configuration service** is where Adobe stores your site's settings. You change them with the tools at [tools.aem.live](https://tools.aem.live/).

:::warning[Changes apply straight away]
Settings have no preview, no pull request and no undo button. Before you change one, copy the current value and save it with the ticket.
:::

## Give people access

EDS uses roles. These are the ones you need most:

| Role | Can do | Give it to |
|---|---|---|
| `author` | Edit and preview | Authors whose work must be approved |
| `publish` | Everything above, and publish or unpublish | Approvers and trusted authors |
| `config_admin` | Everything above, and change the site's configuration | AEM's technical account, and technical leads |
| `admin` | Everything, including access | Two or three named people |

1. Sign in at [tools.aem.live](https://tools.aem.live/) and open the user admin tool.
2. Enter your organisation and site.
3. Check that **your own email address is listed as an administrator**. If it isn't, add it first, or you could lock yourself out.
4. Add each person's email address with the lowest role they need.
5. Ask one of them to sign in to Sidekick and try to preview a page.

:::note[Adding the first role can lock others out]
Once a site has roles, only the people listed can use its authoring actions. Add everyone in one go, and tell the team first.
:::

GitHub access and AEM author access are separate. Set those up too. See [Arrange access](../../a-foundation/prerequisites/access.md).

## Protect the site

By default, anyone who knows a preview or live address can open it. You can require a sign-in instead, for the preview site, the live site or both.

1. Decide what to protect. Protecting preview is enough for most teams.
2. Follow Adobe's guide to [site authentication](https://www.aem.live/docs/authentication-setup-site).
3. Open the address in a private browser window. You should be refused.
4. Sign in through Sidekick, and check that the page opens.

:::danger[Protecting the live site can take production down]
Your CDN reads from the live site. If you protect it, your CDN must send a token with every request. Set up the token in the CDN **first**, and test it on a stage domain. See [Protect the live site](../../d-govern-and-launch/go-live/cdn/cloudflare-protection-and-caching.md#protect-the-live-site).
:::

## Add response headers

Response headers are instructions sent to the browser with each page or file. You add them for a path pattern, such as `/**` for the whole site.

1. Agree the headers with your security team.
2. Add them with the site tools, following Adobe's guide to [custom response headers](https://www.aem.live/docs/custom-headers).
3. Open a page, press `F12`, choose the **Network** tab, refresh, and select the first item in the list. Your header should be there.

Don't allow every site to read your content with `access-control-allow-origin: *` on a protected site.

## Keep a record

EDS doesn't store your settings in GitHub, so changes are easy to lose track of. Keep one page with:

- who the administrators are
- a copy of the current settings, without any tokens or passwords
- the date, reason and owner of each change

## If something is wrong

| What you see | What to do |
|---|---|
| "Not authorised" in the site tools | You aren't an administrator. Ask one of the people on your record. |
| No administrator can sign in | Contact Adobe support. |
| An author can preview but not publish | They have the `author` role. Give them `publish` if the team agrees. |
| AEM can't publish | Check that AEM's technical account is in the list. See [Step 2: Create the site](../../start-here/step-2-create-the-site.md). |
| Production shows an error after you protected the site | The CDN isn't sending the token. Remove the protection from the live site, then set up the CDN. |

## Next step

[Page metadata](./metadata.md)
