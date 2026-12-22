---
title: Secrets, files and access
sidebar_position: 1
description: Keep private things out of the code, and control who can change the site.
tags: [Secrets, Security, Access]
---

## Keep secrets out of the code

A **secret** is anything that gives access, such as a password, token or private key. Everything your JavaScript uses is sent to the visitor's browser, so nothing in it is private. This is true even if the GitHub repository is private.

- Never put a secret in a block, a script, a sheet or a page.
- If a feature needs one, such as a form or a paid service, call a small service of your own that holds it.
- In GitHub, open the repository's security settings and turn on **secret scanning** and **push protection**, if your plan has them.

**A secret has been committed?** Deleting it isn't enough, because Git keeps old versions.

1. Cancel it straight away at the service it belongs to, and create a new one.
2. Remove it from the code.
3. Tell your security team, and check whether anyone used it.

## Choose which files are public

EDS can serve every file in the repository. List anything that visitors don't need in `.hlxignore`, such as notes, tests and build settings:

```text title=".hlxignore"
.*
*.md
package.json
package-lock.json
test/*
```

After merging, open one of those files on your live address, such as `/package.json`. You should see "page not found".

This file keeps things tidy. It isn't a place to rely on for hiding secrets.

## Control access

Check who can use each of these:

| System | What someone could do with it |
|---|---|
| GitHub | Change the live code |
| Content folder or AEM | Change pages |
| Site tools (tools.aem.live) | Change settings and access |
| CDN and DNS | Take the site offline, or send visitors elsewhere |
| Tag manager | Run any code on every page |

Every three months:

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
