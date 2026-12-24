---
title: 15. Security
sidebar_position: 1
description: Protection of code, site access and personal data.
sidebar_custom_props:
  summary: Secrets, privacy
tags: [Security]
---

import DocCardList from '@theme/DocCardList';

EDS sites have no customer-managed server or database. The principal risks are exposed secrets, excessive access and third-party code.

:::note[Organisational policy takes precedence]
These pages describe good practice for EDS. Confirm additional requirements, such as penetration tests and supplier assessments, with the security and privacy teams.
:::

**Responsibility:** the tech lead, with your security and privacy teams.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The repository contains no secrets, and scanning for them is turned on.
- [ ] Two-step sign-in is required for Azure DevOps or GitHub, Adobe, the CDN and DNS.
- [ ] Access has been reviewed in the last three months.
- [ ] Security headers are set on the production domain.
- [ ] No tracking loads before the visitor agrees, where the law requires it.
