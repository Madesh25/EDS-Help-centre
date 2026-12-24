---
title: Access requirements
sidebar_position: 3
description: Required access by role, and the approver for each system.
tags: [Planning, Roles, Access]
---

Submit access requests early. Approval lead times often exceed the setup time.

## Access matrix

| Access | Developer | Author | Site administrator | Granted by |
|---|---|---|---|---|
| Code repository (Azure DevOps or GitHub) | Write | None | Admin | Azure DevOps project administrator or GitHub organisation owner |
| GitHub only: permission to install apps | No | No | Yes, or by request | GitHub organisation owner |
| Azure DevOps only: Cloud Manager, or a GitHub mirror | No | No | Yes | Adobe product administrator or GitHub organisation owner |
| Content source: document folder or AEM author | Read | Write | Admin | Content owner or AEM administrator |
| Site configuration at tools.aem.live | None | Author or publish role | Admin role | The first site administrator |
| Sidekick browser extension | Optional | Yes, for document-based authoring | Yes | Company IT, if extensions are restricted |
| CDN and DNS | No | No | At launch | Network or infrastructure team |

## Priority requests

1. **GitHub organisation owner:** approval of the AEM Code Sync app for the new repository. For Azure DevOps, request the access listed in [CI/CD with Azure DevOps](../../c-azure-devops-and-github/ci-cd/azure-devops.md#prerequisites).
2. **IT:** permission to install Git, Node.js and the AEM CLI on developer workstations.
3. **AEM administrator:** author access and site creation, for Universal Editor projects.
4. **Network team:** notification of the planned launch date.

## Access governance

- Assign at least two site administrators.
- Apply the principle of least privilege.
- Revoke access on the day a team member leaves the project.
