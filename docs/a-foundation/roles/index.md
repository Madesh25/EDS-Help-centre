---
title: 3. Roles
sidebar_position: 3
description: Project roles, responsibilities and separation of duties.
sidebar_custom_props:
  summary: Responsibilities by phase
tags: [Roles, Responsibility matrix]
---

Assign a named owner to each role before the project starts. One person can hold several roles.

## Roles and responsibilities

| Role | Responsibilities |
|---|---|
| Product owner | Writes stories and acceptance criteria, sets priorities, approves releases |
| Designer | Delivers designs for every breakpoint, using the design system and its tokens |
| Developer | Agrees content models, builds blocks and styles, adds tracking, opens pull requests |
| Content author | Creates and maintains pages, fragments, metadata and images; previews and publishes |
| Analyst | Decides which events and values to track, and checks them |
| Tester (QA) | Tests function, layout, accessibility, speed and tracking |
| Reviewer or tech lead | Reviews and approves code, and enforces this SOP |
| Release manager | Coordinates code and content releases, go-live and rollback |

A **site administrator** is also required to manage access and site settings. The tech lead often holds this role. See [Site settings and access](../../b-platform-setup/eds-configuration/site-settings.md).

## Phase ownership

<Figure caption="Main responsibilities across the lifecycle. A filled circle leads, and an open circle supports.">

![Matrix of roles by phase. The product owner and designer lead planning. Developers lead setup, development, analytics, and review and merge. Analysts share the lead on analytics. Authors lead authoring. Testers lead QA. The product owner and release manager lead go-live. Developers and the release manager lead operations.](./img/who-does-what.png)

</Figure>

For a description of each phase, see [Lifecycle](../solution-overview/lifecycle.md).

## Combining roles

The following roles can be combined on small teams:

- product owner and release manager
- developer and site administrator
- author and tester, for pages written by another author

The following duties must remain separate:

- **Developer and reviewer of the same change.** Self-approval is not permitted.
- **Author and approver of sensitive content**, such as prices or legal wording.

## Section checklist

- [ ] Every role has a named person.
- [ ] The release manager and site administrators each have a deputy.
- [ ] Approvers for code, content and releases are documented.
