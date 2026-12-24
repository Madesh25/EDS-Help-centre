---
title: Development environment
sidebar_position: 2
description: Required accounts, toolchain installation and verification.
tags: [AEM CLI, Repository]
---

**Outcome:** the toolchain is installed, and access to the required services is confirmed.

## Prerequisites

| Account | Purpose | Provisioning |
|---|---|---|
| Azure DevOps or GitHub | Source control, code review and CI/CD | [Platform accounts](./platform-accounts.md) |
| Adobe | Content authoring and site administration | [Adobe account](../../b-aem/adobe-setup/adobe-account.md) |
| AEM as a Cloud Service author access | Universal Editor projects | [AEM user access](../../b-aem/adobe-setup/aem-user-access.md) |

## Toolchain

Install the following components in order:

1. **A code editor**, such as [Visual Studio Code](https://code.visualstudio.com/).
2. **Git**, from [git-scm.com](https://git-scm.com/). The default options are sufficient.
3. **Node.js**, version 20 or newer, from [nodejs.org](https://nodejs.org/). Use the LTS release, which includes `npm`.
4. **The AEM CLI**, the local development server. In a new terminal session, run:

   ```bash
   npm install -g @adobe/aem-cli
   ```

On Windows, use PowerShell. Administrator rights are not required.

## Verification

Run the following commands:

```bash
git --version
```

```bash
node --version
```

```bash
aem --version
```

Each command returns a version number. Node.js must be version 20 or later.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| "not recognised" or "command not found" | Open a new terminal session. If the error persists, reinstall the component. |
| PowerShell says running scripts is disabled | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, subject to company policy. |
| "EACCES" or "permission denied" on a Mac or Linux | Install Node.js with a version manager such as [nvm](https://github.com/nvm-sh/nvm), then install the AEM CLI again. |
| The install stops with a network or certificate error | Request access to `registry.npmjs.org` through the corporate network. |

## Next step

[Create the repository](./create-the-repository.md)
