---
title: Site settings and access
sidebar_position: 2
description: User roles, site protection, response headers and change records.
tags: [Access, Roles, Environments]
---

The **configuration service** stores the site settings, which are managed at [tools.aem.live](https://tools.aem.live/).

:::warning[Changes take effect immediately]
Settings have no preview, review or undo function. Record the current value in the change ticket before making a change.
:::

## Manage user access

The principal EDS roles are:

| Role | Permissions | Assign to |
|---|---|---|
| `author` | Edit and preview | Authors whose work must be approved |
| `publish` | Everything above, and publish or unpublish | Approvers and trusted authors |
| `config_admin` | Everything above, and change the site's configuration | AEM's technical account, and technical leads |
| `admin` | Everything, including access | Two or three named people |

1. Sign in at [tools.aem.live](https://tools.aem.live/) and open the user admin tool.
2. Enter your organisation and site.
3. Check that **your own email address is listed as an administrator**. If it is not, add it first to avoid losing administrative access.
4. Add each person's email address with the lowest role they need.
5. Confirm access by asking one user to sign in to Sidekick and preview a page.

:::note[Impact of the first role assignment]
Once a role is assigned, authoring actions are restricted to listed users. Add all users in one operation and notify the team in advance.
:::

GitHub access and AEM author access are managed separately. See [Access requirements](../../a-foundation/prerequisites/access.md).

## Protect the site

By default, preview and live URLs are publicly accessible. Authentication can be required for the preview site, the live site or both.

1. Define the scope of protection. Protecting the preview site is sufficient for most projects.
2. Follow Adobe's guide to [site authentication](https://www.aem.live/docs/authentication-setup-site).
3. Open the URL in a private browser window and confirm that access is denied.
4. Sign in through Sidekick, and check that the page opens.

:::danger[Risk of production outage]
Your CDN reads from the live site. If you protect it, your CDN must send a token with every request. Set up the token in the CDN **first**, and test it on a stage domain. See [Protect the live site](../../d-govern-and-launch/go-live/cdn/cloudflare-protection-and-caching.md#protect-the-live-site).
:::

## Add response headers

Response headers are instructions sent to the browser with each page or file. You add them for a path pattern, such as `/**` for the whole site.

1. Agree the headers with your security team.
2. Add them with the site tools, following Adobe's guide to [custom response headers](https://www.aem.live/docs/custom-headers).
3. Open a page, press `F12`, choose the **Network** tab, refresh, and select the first item in the list. Confirm that the header is present.

Do not allow every site to read your content with `access-control-allow-origin: *` on a protected site.

## Maintain a configuration record

Site settings are not version-controlled. Maintain a record that contains:

- who the administrators are
- a copy of the current settings, without any tokens or passwords
- the date, reason and owner of each change

## Troubleshooting

| Symptom | Resolution |
|---|---|
| "Not authorised" in the site tools | The user is not an administrator. Contact a listed administrator. |
| No administrator can sign in | Contact Adobe support. |
| An author can preview but not publish | They have the `author` role. Give them `publish` if the team agrees. |
| AEM cannot publish | Check that AEM's technical account is in the list. See [Site provisioning](../../getting-started/site-provisioning.md). |
| Production shows an error after you protected the site | The CDN is not sending the token. Remove the protection from the live site, then set up the CDN. |

## Next step

[Page metadata](./metadata.md)
