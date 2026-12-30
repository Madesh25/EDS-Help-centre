---
title: 22. Project audit
sidebar_position: 5
description: Manual audit of the AEM, code platform, EDS, CDN and operational setup of a project.
sidebar_custom_props:
  summary: Setup checks, findings
tags: [Audit, Quality assurance]
---

import DocCardList from '@theme/DocCardList';

A **project audit** establishes which setup work is complete and which is not. Use it when taking over a project, before go-live, or as a periodic review.

<Figure caption="The six stages of an audit.">

![Prepare the scope and access, check the setup of AEM, code, EDS and CDN, test pages, content and releases, interview the team, record findings with a severity, then report, sign off and recheck](./img/audit-steps.svg)

</Figure>

**Responsibility:** an auditor who did not complete the setup, supported by the tech lead.

## Method

1. Complete the pages in order. Omit the platforms that the project does not use.
2. Open the location given for each check, and compare it with the completion criteria.
3. Assign a [status](./prepare-the-audit.md#status-values), and save a screenshot or link as evidence.
4. For an incomplete item, follow the link in the last column to the relevant procedure.
5. Add each problem to the [findings log](./record-the-results.md#findings-log).

:::warning[Read only]
Do not change settings during the audit. Changes at tools.aem.live take effect immediately and have no undo function.
:::

Pictures marked "Illustration, not a real screen" use sample data and show where to look. The layout of the actual product differs.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The scope and environments are agreed.
- [ ] Every check has a status and evidence.
- [ ] Every finding has a severity, an owner and a due date.
- [ ] The report is signed off.
- [ ] Corrected items have been checked again.
