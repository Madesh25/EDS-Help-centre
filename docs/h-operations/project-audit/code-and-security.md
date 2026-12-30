---
title: Audit code and security
sidebar_position: 6
description: Checks for block quality, repository hygiene, access, headers and consent.
tags: [Audit, Blocks, Security, Linting]
---

**Outcome:** the condition of the code, and of the security controls, is recorded.

## Code and blocks

A developer completes these checks in a local copy of the repository.

| Check | Method | Completion criteria | If incomplete |
|---|---|---|---|
| Block list | Compare the agreed list with the `blocks` folder | Every agreed block exists, and unused blocks are identified | [Plan and design](../../a-overview/project-planning/plan-and-design.md) |
| Blocks in the editor | Universal Editor: select a section, then **Add** | Every block is listed, with the correct fields | [Universal Editor fields](../../e-development/block-development/universal-editor-fields.md#troubleshooting) |
| Missing content | Open the test page of each block | Full, partial and empty content all display correctly | [Test the block](../../e-development/block-development/build-a-block.md#6-test-the-block) |
| Core library | Compare `scripts/aem.js` with Adobe's boilerplate | It has no local changes, and is a recent version | [Continuous improvement](../change-control/index.md#continuous-improvement) |
| Linting | `npm run lint` | No errors | [Coding standards](../../e-development/block-development/coding-standards.md) |
| Generated files, for Universal Editor | `npm run build:json`, then `git status` | No `component-*.json` file changes | [Generated files](../../c-azure-devops-and-github/ci-cd/quality-gates.md#generated-files) |
| Internal files | Open `/package.json` on the live address | "Page not found" | [Public file control](../../g-cdn-and-go-live/security/secrets-and-access.md#public-file-control) |
| Template files | `README.md` and the repository root | `{repo}` and `{owner}` are replaced, and maintenance files are removed | [Create the repository](../../c-azure-devops-and-github/ci-cd/azure-devops.md#1-create-the-repository) |

<Figure caption="Every agreed block is in the Add menu. Illustration.">

![Illustration of the Add menu in Universal Editor, with the blocks Cards, Hero and Notice marked](./img/ue-add.png)

</Figure>

<Figure caption="Linting reports no errors, and the rebuild changes no files. Illustration.">

![Illustration of a terminal where linting reports no errors and git status reports a clean working tree](./img/lint.png)

</Figure>

## Security and privacy

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Secrets | Search the repository for `password`, `secret`, `token` and `key` | No credentials are present | [Secret management](../../g-cdn-and-go-live/security/secrets-and-access.md#secret-management) |
| Secret scanning | Repository settings | Scanning is on, or the pull request checklist includes a review | [Secret scanning](../../c-azure-devops-and-github/ci-cd/quality-gates.md#secret-scanning) |
| Two-step sign-in | Adobe, the code platform, CDN and DNS | Required for every user | [Security](../../g-cdn-and-go-live/security/index.md) |
| Access review | The review record | Completed in the last three months | [Control access](../../g-cdn-and-go-live/security/secrets-and-access.md#control-access) |
| Publishing rights | tools.aem.live and AEM groups | Only approvers and trusted authors can publish | [Enforce approval](../../f-content/publishing/approve-and-schedule.md#enforce-approval) |
| Response headers | Browser: `F12`, **Network**, first item | The agreed security headers are present. Production has no `x-robots-tag: noindex`. | [Security headers](../../g-cdn-and-go-live/security/headers-and-privacy.md#security-headers) |
| Consent | A private window, with **Network** open | Nothing is sent to analytics or marketing tools before consent | [Consent](../../g-cdn-and-go-live/security/headers-and-privacy.md#consent) |
| WAF rules | The CDN's security rules | The rules agreed with the security team are active | [Security rules](../../g-cdn-and-go-live/cdn/cloudflare-protection-and-caching.md#add-security-rules) |

<Figure caption="The security headers are present, and x-robots-tag is absent. Illustration.">

![Illustration of response headers with three security headers and no x-robots-tag header](./img/headers.png)

</Figure>

:::danger[Exposed credential]
If a credential is found, do not copy it into the report. Notify the tech lead immediately, and revoke it as described in [Secret management](../../g-cdn-and-go-live/security/secrets-and-access.md#secret-management).
:::

## Verification

Each check has a status and evidence, and no credential appears in the evidence. If one does, delete the file and notify the security team.

## Next step

[Audit operations](./operations.md)
