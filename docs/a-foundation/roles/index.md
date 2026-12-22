---
title: 3. Roles
sidebar_position: 3
description: Who does what on an EDS project, and how to share the work on a small team.
sidebar_custom_props:
  summary: Responsibilities by phase
tags: [Roles, Responsibility matrix]
---

Name one person for each role before the project starts. One person can hold several roles.

## Roles and responsibilities

| Role | Responsibilities |
|---|---|
| Product owner | Writes stories and acceptance criteria, sets priorities, approves releases |
| Designer | Delivers designs for every breakpoint, using the design system and its tokens |
| Developer | Agrees content models, builds blocks and styles, adds tracking, opens pull requests |
| Content author | Creates and looks after pages, fragments, metadata and images; previews and publishes |
| Analyst | Decides which events and values to track, and checks them |
| Tester (QA) | Tests function, layout, accessibility, speed and tracking |
| Reviewer or tech lead | Reviews and approves code, and keeps the team to this SOP |
| Release manager | Coordinates code and content releases, go-live and rollback |

You also need a **site administrator**, who gives people access and changes the site's settings. The tech lead often does this. See [Site settings and access](../../b-platform-setup/eds-configuration/site-settings.md).

## Who leads each phase

<Figure caption="Main responsibilities across the lifecycle. A filled circle leads, and an open circle supports.">

![Matrix of roles by phase. The product owner and designer lead planning. Developers lead setup, development, analytics, and review and merge. Analysts share the lead on analytics. Authors lead authoring. Testers lead QA. The product owner and release manager lead go-live. Developers and the release manager lead operations.](./img/who-does-what.png)

</Figure>

For what each phase involves, see [Lifecycle](../solution-overview/lifecycle.md).

## On a small team

These roles combine well:

- product owner and release manager
- developer and site administrator
- author and tester, for pages somebody else wrote

Keep these apart:

- **Developer and reviewer of the same change.** Nobody should approve their own code.
- **Author and approver of sensitive content**, such as prices or legal wording.

## Section checklist

- [ ] Every role has a named person.
- [ ] The release manager and site administrators each have a stand-in.
- [ ] Everyone knows who approves code, content and releases.
