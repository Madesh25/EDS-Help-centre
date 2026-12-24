---
title: Quality gates
sidebar_position: 3
description: Automated and manual checks required before a change is merged.
tags: [CI/CD, Linting, Performance, Quality assurance]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A **quality gate** is a check that must pass before a change is merged.

## Gate definition

| Gate | Type | Requirement | Enforcement |
|---|---|---|---|
| Linting | Automated | `npm run lint` completes without errors | Mandatory |
| Generated files | Automated | JSON files match the field definitions | Mandatory for Universal Editor |
| Secret scanning | Automated | No credentials in the change | Mandatory where available |
| Performance | Manual or automated | Lighthouse mobile score close to 100 | Mandatory for changes to blocks, styles and scripts |
| Preview validation | Manual | The change is verified on the branch preview | Mandatory |
| Code review | Manual | Approval by a second developer | Mandatory |

## Linting

Linting applies ESLint to JavaScript and JSON, and Stylelint to CSS. It is included in both boilerplates and in the pipelines for [GitHub](./github.md#2-configure-the-ci-workflow) and [Azure DevOps](./azure-devops.md#2-create-the-ci-pipeline).

## Generated files

Universal Editor projects commit three generated files. This gate rebuilds them and fails if the committed versions are outdated. Add it as the final pipeline step.

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

```yaml title=".azuredevops/ci.yml"
  - script: |
      npm run build:json
      git diff --exit-code -- component-definition.json component-filters.json component-models.json
    displayName: Check generated files
```

</TabItem>
<TabItem value="github" label="GitHub">

```yaml title=".github/workflows/main.yaml"
      - name: Check generated files
        run: |
          npm run build:json
          git diff --exit-code -- component-definition.json component-filters.json component-models.json
```

</TabItem>
</Tabs>

To resolve a failure, run `npm run build:json` locally and commit the generated files.

## Secret scanning

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

Enable **GitHub Secret Protection for Azure DevOps** in the repository settings, where it is licensed. Otherwise, include a secret review in the pull request checklist.

</TabItem>
<TabItem value="github" label="GitHub">

Enable **secret scanning** and **push protection** in the security settings of the repository. Availability depends on the GitHub plan.

</TabItem>
</Tabs>

If a secret is committed, follow [Secret management](../../g-cdn-and-go-live/security/secrets-and-access.md#secret-management).

## Performance

1. Open [PageSpeed Insights](https://pagespeed.web.dev/).
2. Test the same page on the `main` preview and on the branch preview.
3. Record both mobile scores in the pull request.
4. If the branch score is lower, resolve the cause before merging. See [Performance](../../e-development/block-development/performance.md).

## Preview validation

Include the following in each pull request:

```text
Before: https://main--<repo>--<owner>.aem.page/<page>
After:  https://<branch>--<repo>--<owner>.aem.page/<page>
Mobile score before / after:
```

The reviewer validates the change against the [reviewer checklist](../../e-development/release/review-and-merge.md#reviewer-check-the-change).

## Failed gates

| Failed gate | Required action |
|---|---|
| Linting | Correct the errors locally with `npm run lint:fix`, then push the fix |
| Generated files | Rebuild and commit the JSON files |
| Secret scanning | Revoke the credential, then remove it from the change |
| Performance | Identify and correct the regression |

Do not bypass or disable a gate to complete a merge. For urgent fixes, see [Urgent changes](../../h-operations/change-control/index.md#urgent-changes).
