---
title: Secrets, files and access
sidebar_position: 1
description: Secret management, public file control and access reviews.
tags: [Secrets, Security, Access]
---

## Secret management

A **secret** is anything that gives access, such as a password, token or private key. Everything your JavaScript uses is sent to the visitor's browser, so nothing in it is private. This applies even if the repository is private.

- Never put a secret in a block, a script, a sheet or a page.
- If a feature needs one, such as a form or a paid service, call a small service of your own that holds it.
- Enable secret scanning on the code platform. See [Quality gates](../../c-azure-devops-and-github/ci-cd/quality-gates.md#secret-scanning).

**If a secret is committed,** deleting it is not sufficient, because it remains in the Git history.

1. Revoke it immediately at the issuing service, and create a replacement.
2. Remove it from the code.
3. Notify the security team and review access logs for misuse.

## Public file control

EDS can serve every file in the repository. List anything that visitors do not need in `.hlxignore`, such as notes, tests and build settings:

```text title=".hlxignore"
.*
*.md
package.json
package-lock.json
test/*
```

After merging, open one of those files on your live address, such as `/package.json`. You should see "page not found".

`.hlxignore` is not a security control and must not be used to hide secrets.

## Control access

Review access to the following systems:

| System | Risk of unauthorised access |
|---|---|
| GitHub or Azure DevOps | Change the live code |
| Content folder or AEM | Change pages |
| Site tools (tools.aem.live) | Change settings and access |
| CDN and DNS | Take the site offline, or send visitors elsewhere |
| Tag manager | Run any code on every page |

Perform an access review every three months:

1. List the people with access to each system.
2. Remove anyone who has left or changed role.
3. Lower anyone who has more access than they need.
4. Check that at least two people can manage each system.
5. Record the date and who did it.

Remove a leaver's access on their last day, without waiting for the review.

## Keep code up to date

- Check a library's licence and history before adding it, and keep a copy in the repository.
- Turn on Dependabot or Renovate, so that you are told about updates.
- Follow Adobe's changes to the boilerplate, and update `scripts/aem.js` from there.

## Next step

[Security headers and privacy](./headers-and-privacy.md)
