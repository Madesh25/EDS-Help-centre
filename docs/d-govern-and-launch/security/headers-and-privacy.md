---
title: Security headers and privacy
sidebar_position: 2
description: HTTP security headers, consent management and personal data.
tags: [Security, Consent, Analytics]
---

## Security headers

Security headers restrict unsafe browser behaviour:

| Header | Purpose | Recommended value |
|---|---|---|
| `Strict-Transport-Security` | Always use a secure connection | `max-age=31536000` |
| `X-Content-Type-Options` | Do not guess file types | `nosniff` |
| `Referrer-Policy` | Share less about where a visitor came from | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Turn off features you do not use, such as the camera | `camera=(), microphone=(), geolocation=()` |
| `Content-Security-Policy` | Control which code can run | Already set in the boilerplate's `head.html` |

1. Agree the values with your security team.
2. Add them as described in [Add response headers](../../b-platform-setup/eds-configuration/site-settings.md#add-response-headers), or in your CDN.
3. Check every type of page, plus forms, videos and Universal Editor. A strict header can break them.
4. Scan your production domain with a header checker your security team recommends.

Be careful with `Strict-Transport-Security`. Browsers remember it, so confirm that `https` works everywhere first.

Do not loosen the boilerplate's `Content-Security-Policy` to make a third-party script work. Ask its supplier for a version that works with it.

## Consent

In many countries you need the visitor's agreement before you use tracking cookies or marketing tools. Your legal team decides the rules. The code must follow them.

1. Choose a consent tool, also called a consent management platform.
2. Connect it to the site:
   - **Document-based boilerplate:** `scripts/consent-check.js` holds a sample check that always declines consent. Replace it with an integration for the consent platform. Put tracking code in `scripts/consented.js`, which loads only after consent is given.
   - **Universal Editor boilerplate:** `scripts/delayed.js` loads after three seconds and **does not check for consent**. Add that check before you load any tracking.
3. Provide a control for changing consent, usually a link in the footer.

**Verification:** open the site in a private window with the **Network** tab open. Before you answer, and after you refuse, nothing should go to analytics or marketing services. After you accept, it should.

EDS has its own measurement of real visits, called Operational Telemetry. Adobe says that it samples a small share of visits and collects no personal information. Ask your privacy team to confirm that this meets your rules.

## Personal information

- Collect only what you need, and say why.
- Never put names, email addresses or account numbers in a web address or a tracking event.
- Send forms to an approved service over `https`. Do not store answers in a sheet that EDS publishes, because anyone could read it.
- Keep the privacy and cookie pages up to date when you add a tool.

If personal information is exposed, treat it as [a critical incident](../../e-support-and-improve/incidents/handle-an-incident.md) and tell your privacy team immediately.
