---
title: Record the results
sidebar_position: 8
description: Findings log, severity levels, summary, sign-off and recheck.
tags: [Audit, Defects]
---

**Outcome:** the findings are prioritised, assigned and signed off.

Keep the completed audit in a private location. This site is public, so **do not add project results here**.

## Check record

Keep one row for each check. The columns can be copied into a spreadsheet:

| Check | Platform | Status | Evidence | Date |
|---|---|---|---|---|
| Branch policies | Azure DevOps | Not done | Screenshot 12 | 5 January 2027 |
| Environments | Cloud Manager | Done | Screenshot 4 | 5 January 2027 |

## Findings log

Add one row for each problem, with the most severe first:

| Platform | Problem | Severity | Action | Owner | Due date |
|---|---|---|---|---|---|
| Azure DevOps | No reviewer is required on `main` | High | Configure the branch policies | Tech lead | 8 January 2027 |

## Severity

| Level | Definition |
|---|---|
| **Critical** | The site is down, or a secret or personal data is exposed |
| **High** | A main journey fails, or an unreviewed change can reach production |
| **Medium** | Setup is incomplete, but an alternative exists |
| **Low** | A minor fault, or a missing document |

Handle a critical finding as [an incident](../incidents/handle-an-incident.md). Do not wait for the report.

## Report

1. Count the checks that are **Done**, **Not done** and **No access** for each platform. Exclude **N/A**.
2. List the critical and high findings first.
3. State what was not audited, and why.
4. Agree an owner and due date for each finding.
5. Obtain sign-off.

Use the following template:

```text
Project:
Audit period:
Checks done / total:
Critical findings:
High findings:
Medium and low findings:
Not audited, with reason:
Signed off by (auditor, tech lead, product owner):
Recheck date:
```

## Recheck

After a finding is resolved, repeat the original check and save new evidence. Then change the status to **Done**.

Settings changes follow [Change control](../change-control/index.md).

## Verification

- [ ] Every finding has a severity, an owner and a due date.
- [ ] The number of checks in the summary matches the check record.
- [ ] The report contains no credentials or personal data.
- [ ] A recheck date is agreed.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The severity is disputed | Assign the higher level until the product owner and tech lead agree. |
| A finding has no owner | Assign it to the tech lead, who delegates it. |
| Many checks are **No access** | Do not report a completion rate for that platform. Obtain access, then repeat the checks. |

## Next step

[Appendices](../appendices/index.md)
