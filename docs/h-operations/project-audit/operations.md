---
title: Audit operations
sidebar_position: 7
description: Checks for documentation, monitoring, rollback and project-specific features.
tags: [Audit, Monitoring, Rollback]
---

**Outcome:** the project's readiness to operate and recover the site is recorded.

## Documents and monitoring

| Check | Completion criteria | If incomplete |
|---|---|---|
| Architecture | A current diagram shows AEM, code, CDN and integrations | [Architecture](../../a-overview/eds-overview/architecture.md) |
| Release notes | Each release has a date, approver and rollback procedure | [Record the release](../../e-development/release/release-a-change.md#record-the-release) |
| Incident process | Severity levels and a contact list exist, including the Adobe support route | [Incident response](../incidents/handle-an-incident.md) |
| Uptime monitoring | The production domain and certificate expiry date are monitored | [Set up an uptime check](../monitoring/watch-the-site.md#set-up-an-uptime-check) |
| Training | Authors can create, preview and publish a page independently | [Training](../training/index.md) |

<Figure caption="Pages and the certificate are monitored, and alerts go to a group. Illustration.">

![Illustration of an uptime monitoring tool with two page checks and a certificate check](./img/uptime.png)

</Figure>

## Team interview

The following items cannot be confirmed on a screen. Record the name of the person who confirms each one.

| Topic | Completion criteria | If incomplete |
|---|---|---|
| Rollback | Code and content rollback have been tested, and two people can perform them | [Roll back a change](../../e-development/release/roll-back.md) |
| Content restore | The AEM administrator knows the procedure, and has tested it outside production | Ask the AEM administrator to schedule a test |
| Approvals | Approvers for content and releases are documented | [Approval matrix](../../f-content/publishing/approve-and-schedule.md#approval-matrix) |
| Alerts | A test alert reached a group, not one person | [Set up an uptime check](../monitoring/watch-the-site.md#set-up-an-uptime-check) |
| Renewals | Each token and certificate has an owner and an expiry date | [Token management](../../c-azure-devops-and-github/ci-cd/azure-devops.md#token-management) |
| Analytics | The analyst has compared the events with the tracking plan | [Analytics and tracking](../monitoring/analytics-and-tracking.md#verification) |

## Project-specific features

Set the status to **N/A** where a feature is not used.

| Feature | Completion criteria | If incomplete |
|---|---|---|
| Protected live site | The CDN sends the site token. `.aem.live` returns 401, and the production domain opens normally. | [Protect the live site](../../g-cdn-and-go-live/cdn/cloudflare-protection-and-caching.md#protect-the-live-site) |
| Several languages | Each language has its own menu, footer and labels, and the correct `lang` value | [Set up languages](../../b-aem/authoring-setup/languages-and-sites.md#set-up-languages) |
| Several sites on one repository | Each site has its own content source, settings and domain | [One codebase, several sites](../../a-overview/eds-overview/reference-architecture/delivery-lifecycles.md#one-codebase-several-sites) |
| Business APIs | Data is validated on the server, responses are not cached, and the browser code contains no key | [Security requirements](../../a-overview/eds-overview/reference-architecture/api-integration.md#security-requirements) |
| Approval workflow in AEM | A test author cannot publish without a second person | [Enforce the approval](../../a-overview/eds-overview/reference-architecture/delivery-lifecycles.md#enforce-the-approval) |
| CDN rules in `config/cdn.yaml` | The Edge Delivery pipeline exists, and its latest run succeeded | [Add rules](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md#5-add-rules-optional) |
| Existing AEM pages on the same domain | Both platforms answer on their own paths, and the Dispatcher blocks `/crx` and `/system/console` | [Path routing](../../a-overview/eds-overview/reference-architecture/path-routing.md) |

<Figure caption="Direct access is refused, and the production domain opens. Illustration.">

![Illustration of a terminal where the live address returns 401 and the production domain returns 200](./img/protected.png)

</Figure>

## Verification

Every row has a status, and each interview item has a name. If nobody can confirm an item, set it to **Not done**.

## Next step

[Record the results](./record-the-results.md)
