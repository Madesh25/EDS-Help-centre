---
title: 14. Security
sidebar_position: 2
description: Protect the code, the site and visitors' personal information.
sidebar_custom_props:
  summary: Secrets, privacy
tags: [Security]
---

import DocCardList from '@theme/DocCardList';

EDS has no server or database of your own to attack. The main risks are what you put in the repository, who has access, and which third-party code runs on your pages.

:::note[Your organisation's rules come first]
These pages describe good practice for EDS. Ask your security and privacy teams what else you must do, such as penetration tests, supplier checks or record keeping.
:::

**Who does this:** the tech lead, with your security and privacy teams.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The repository contains no secrets, and scanning for them is turned on.
- [ ] Two-step sign-in is required for GitHub, Adobe, the CDN and DNS.
- [ ] Access has been reviewed in the last three months.
- [ ] Security headers are set on the production domain.
- [ ] No tracking loads before the visitor agrees, where the law requires it.
