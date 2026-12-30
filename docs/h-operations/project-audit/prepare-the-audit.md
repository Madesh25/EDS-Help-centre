---
title: Prepare the audit
sidebar_position: 1
description: Scope, access requests, status values and evidence rules.
tags: [Audit, Access, Planning]
---

**Outcome:** the scope is agreed, and the auditor can open every platform.

## Define the scope

Record the following in the project's private workspace:

```text
Project and site address:
Auditor:
Audit period:
Environments included:
Authoring approach:
Code platform:
CDN:
Not included:
```

## Request access

Request view-only access where the platform offers it. Approval is often the longest delay.

| Platform | Address |
|---|---|
| Adobe Admin Console | [adminconsole.adobe.com](https://adminconsole.adobe.com/) |
| Cloud Manager | [my.cloudmanager.adobe.com](https://my.cloudmanager.adobe.com/) |
| AEM author | The author link in Cloud Manager |
| Azure DevOps or GitHub | The organisation's address |
| EDS site tools | [tools.aem.live](https://tools.aem.live/) |
| CDN, analytics and uptime monitoring | Provided by the project team |

## Status values

| Status | Use when |
|---|---|
| **Done** | The auditor has seen that the criteria are met |
| **Not done** | The criteria are not met, or are met only in part |
| **No access** | The auditor cannot open the page. The work may still be complete. |
| **N/A** | The check does not apply to the project |

## Evidence

- Save one screenshot or link for each check, with the date.
- Where a person confirms an item verbally, record the name.
- Hide tokens, passwords and personal data.
- Store evidence in a private location, because it can reveal weaknesses.

## Verification

Sign in to each platform once. Each one opens, and shows the correct organisation and project.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| A platform shows no projects | Check the selected organisation, then confirm the role with its administrator. |
| Settings pages are hidden | The role is too low. Request view access, or review the page with an administrator who shares their screen. |
| Access is refused by policy | Set the status to **No access**, and record it in the report. |

## Next step

[Audit Adobe and AEM](./adobe-and-aem.md)
