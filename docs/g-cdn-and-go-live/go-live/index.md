---
title: 17. Go-live
sidebar_position: 3
description: Quality checks, domain configuration and launch.
sidebar_custom_props:
  summary: Quality checks, launch
tags: [Go-live]
---

import DocCardList from '@theme/DocCardList';

This section covers the initial launch on the production domain. For subsequent changes, see [Release](../../e-development/release/index.md).

<Figure caption="The six steps of a launch.">

![Check quality and content, prepare the CDN and certificate, rehearse on a stage domain, decide whether to go, switch the DNS to the new site, then watch, fix and support](./img/launch-steps.svg)

</Figure>

**Responsibility:** the release manager leads. The developer, testers, authors and the team that runs your domain and network all take part.

Start planning at least four weeks ahead. Certificates, network changes and approvals usually take longer than the technical work.

## Prerequisites

- The security settings are reviewed. See [Security](../security/index.md).
- The CDN passes its tests on a stage domain. See [CDN](../cdn/index.md).

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The quality checks are signed off.
- [ ] The CDN works on a stage domain, and published changes appear there quickly.
- [ ] The launch plan includes timings, owners and a rollback procedure.
- [ ] The go or no-go decision is recorded.
- [ ] Post-launch monitoring is assigned.
