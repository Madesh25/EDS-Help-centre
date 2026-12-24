---
title: API integration
sidebar_position: 3
description: Pattern for calling business services from EDS blocks.
tags: [Architecture, Security, Blocks]
---

EDS serves static pages and code. Features such as lead forms, one-time passwords and account data need a separate API platform. This page describes a secure pattern for calling it from a block.

<Figure caption="A block calls the site's own domain, and the CDN sends the call to the API platform.">

![An EDS block in the browser calls the CDN, which routes /services/* without caching to the API gateway. The gateway applies rate, size and schema limits, then calls the backend for frontend. That service uses the session service and the core service. The core service obtains a token from the identity service and calls the business systems. EDS and Adobe serve only the page and block code.](./img/api-flow.svg)

</Figure>

## Components

| | Component | Responsibility |
|---|---|---|
| 1 | **EDS block** | Displays the form, validates input for usability, and shows results and errors |
| 2 | **CDN and WAF** | Routes `/services/*`, blocks attacks and never caches the response |
| 3 | **API gateway** | Applies rate limits, a maximum request size and schema validation |
| 4 | **Backend for frontend (BFF)** | The only service that the gateway exposes. It validates each request and controls the steps of the journey. |
| 5 | **Session service** | Stores the state of the journey on the server |
| 6 | **Core service** | Calls the business systems, with its own service identity |

A **backend for frontend** is a service built for one user interface. The browser makes one simple call, and the service combines the calls to the systems behind it.

## Example: lead form with a one-time password

1. The visitor submits the form. The block sends the data to `/services/lead`, with a bot-protection token.
2. The BFF verifies the bot-protection token with its provider, and validates every field.
3. The session service stores the details. The browser receives only a session reference, in a cookie.
4. The core service requests the one-time password.
5. The visitor enters the code. The BFF checks it, with a limit on the number of attempts.
6. The BFF reads the details **from the session**, not from the browser, and the core service creates the lead.
7. The block displays the confirmation. The session is deleted.

Step 6 is essential. If the browser sent the details again, a visitor could verify one phone number and submit another.

## Security requirements

- [ ] The block contains no key or secret. See [Secret management](../../../g-cdn-and-go-live/security/secrets-and-access.md#secret-management).
- [ ] Every rule is enforced on the server. Validation in the browser is for usability only.
- [ ] The session cookie has `HttpOnly`, `Secure` and `SameSite` set, a short lifetime and no personal data.
- [ ] Requests that change data are protected against cross-site request forgery.
- [ ] Responses include `Cache-Control: no-store`, and the CDN has a rule that bypasses the cache for `/services/*`.
- [ ] Stored personal data is encrypted, and is deleted when it is no longer needed.
- [ ] Error messages do not reveal internal details.
- [ ] Consent is recorded before personal data is processed, where the law requires it.

## Test before production

Relative addresses such as `/services/lead` work only where the CDN routes them. `localhost:3000`, `.aem.page` and `.aem.live` do not use your CDN, so these calls return 404 there.

| Environment | Option |
|---|---|
| Local | Use a mock response, or a test API that accepts calls from `http://localhost:3000` |
| Branch and preview | A test API that accepts calls from the project's `.aem.page` addresses (CORS) |
| Stage domain | The full route through the CDN, to the test API |
| Production | The full route, to the production API |

Set the API address for each environment in one shared script, not in each block. Never allow test origins on the production API.

## Block behaviour

- Load the page first, and call the API only when it is needed.
- Show a loading state, and disable the submit button while a request is running.
- Set a time limit for each call.
- If the call fails, keep the visitor's input, explain the problem and offer another contact option.
- Announce results and errors to screen readers.

## Verification

1. Submit the form on the stage domain, with the browser's **Network** tab open.
2. Confirm that calls go to the site's own domain, and that no secret or unnecessary data is returned.
3. Repeat the last request with changed data. The server rejects it, or ignores the changed fields.
4. Stop the test API and submit again. The block shows a clear error, and the rest of the page works.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| 404 on `/services/*` | The CDN rule is missing, or the page is open on an address that does not use the CDN. |
| "Blocked by CORS policy" | The call goes to another domain. In production, use a relative address. In test environments, allow the exact origin. |
| A visitor sees another visitor's data | The CDN cached a response. **Treat this as a critical incident:** disable the route, clear the cache and add the bypass rule. See [Incident response](../../../h-operations/incidents/handle-an-incident.md). |
| 429 "Too many requests" | The rate limit is too low, or the block repeats failed calls without a delay. |
| The session is lost between steps | Check the cookie's domain, path and `SameSite` value. |
| "Blocked by Content Security Policy" | The project has added connection rules to the policy, and the API is on another domain. Prefer a relative address to extending the policy. |

## Next step

[Code and content lifecycles](./delivery-lifecycles.md)

## Related sections

- [Secrets, files and access](../../../g-cdn-and-go-live/security/secrets-and-access.md)
- [Security headers and privacy](../../../g-cdn-and-go-live/security/headers-and-privacy.md)
- [Block development standard](../../../e-development/block-development/build-a-block.md)
