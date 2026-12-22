---
title: Arrange access
sidebar_position: 2
description: Who needs access to what, and who can grant it.
tags: [Planning, Roles, Access]
---

Ask for access early. Company approvals can take longer than the setup itself.

## Who needs what

| Access | Developer | Author | Site administrator | Who usually grants it |
|---|---|---|---|---|
| GitHub repository | Write | None | Admin | GitHub organisation owner |
| Permission to install GitHub apps | No | No | Yes, or by request | GitHub organisation owner |
| Content source: document folder or AEM author | Read | Write | Admin | Content owner or AEM administrator |
| Site configuration at tools.aem.live | None | Author or publish role | Admin role | The first site administrator |
| Sidekick browser extension | Useful | Yes, for documents | Yes | Company IT, if extensions are restricted |
| CDN and DNS | No | No | At launch | Network or infrastructure team |

## Requests to send first

1. Ask the GitHub organisation owner to approve the **AEM Code Sync** app for the new repository.
2. Ask IT whether developers can install Git, Node.js and the AEM CLI.
3. For Universal Editor, ask the AEM administrator for author access, and for help creating the site.
4. Tell the team that runs your domain and CDN the planned launch date.

## Keep access tidy

- Name at least two site administrators, so that one absence doesn't block you.
- Give people the lowest access that lets them do their job.
- Remove access on the day someone leaves the project.
