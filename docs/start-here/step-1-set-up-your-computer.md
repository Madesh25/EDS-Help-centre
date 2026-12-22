---
title: "Step 1: Set up your computer"
sidebar_position: 2
description: Install the tools and create the accounts you need.
tags: [Getting started, AEM CLI]
---

**Result:** three commands work in your terminal, and you can sign in to the services you need.

## Accounts

| Account | Needed for | How to get it |
|---|---|---|
| GitHub | Storing and reviewing code | Sign up at [github.com](https://github.com/). For work projects, ask to join your organisation. |
| Adobe | Writing content and using the site tools | Sign up at [adobe.com](https://www.adobe.com/), or use your company sign-in |
| AEM as a Cloud Service author access | Universal Editor path only | Ask your AEM administrator |

## Tools

Install these in order:

1. **A code editor**, such as [Visual Studio Code](https://code.visualstudio.com/).
2. **Git**, from [git-scm.com](https://git-scm.com/). Accept the default options.
3. **Node.js**, version 20 or newer, from [nodejs.org](https://nodejs.org/). Choose the LTS version. It includes `npm`.
4. **The AEM CLI**, which runs your site locally. Open a **new** terminal window and run:

   ```bash
   npm install -g @adobe/aem-cli
   ```

On Windows, use PowerShell as your terminal. You don't need to run it as an administrator.

## Check it worked

Run these one at a time:

```bash
git --version
```

```bash
node --version
```

```bash
aem --version
```

Each one should print a version number. The Node.js number must be 20 or higher.

## If something is wrong

| What you see | What to do |
|---|---|
| "not recognised" or "command not found" | Close the terminal and open a new one. If it still fails, install that tool again. |
| PowerShell says running scripts is disabled | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, then try again. On a work computer, ask IT first. |
| "EACCES" or "permission denied" on a Mac or Linux | Install Node.js with a version manager such as [nvm](https://github.com/nvm-sh/nvm), then install the AEM CLI again. |
| The install stops with a network or certificate error | Your company network may block it. Ask IT to allow `registry.npmjs.org`. |
