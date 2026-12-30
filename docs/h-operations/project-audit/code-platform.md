---
title: Audit the code platform
sidebar_position: 3
description: Checks for the repository, pipeline, branch protection and EDS connection in Azure DevOps or GitHub.
toc_max_heading_level: 2
tags: [Audit, Azure DevOps, GitHub, CI/CD]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** the status of the repository, pipeline, protection rules and code synchronisation is recorded.

Select the platform that hosts the code. For Azure DevOps with a GitHub mirror, also complete the **AEM Code Sync** check on the GitHub tab.

## Checks

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Project | **Project settings > Overview** | The visibility is **Private** | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| Users | **Organization settings > Users** | Developers have **Basic** access, and leavers are removed | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| Repository | **Repos > Files** | `blocks`, `scripts` and `styles` are on `main` | [Create the repository](../../c-azure-devops-and-github/ci-cd/azure-devops.md#1-create-the-repository) |
| CI pipeline | **Pipelines** | The latest run on `main` succeeded, and includes linting | [Create the CI pipeline](../../c-azure-devops-and-github/ci-cd/azure-devops.md#2-create-the-ci-pipeline) |
| Pipeline capacity | **Organization settings > Parallel jobs** | At least one job is available | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| Branch policies | **Project settings > Repositories > Policies**, `main` | One reviewer and a successful build are required, without self-approval. Contributors cannot bypass policies or force push. | [Configure branch policies](../../c-azure-devops-and-github/ci-cd/azure-devops.md#3-configure-branch-policies) |
| EDS connection | Cloud Manager: **Repositories**, or the mirror pipeline | The repository is `READY`, or the latest mirror run succeeded | [Connect Azure Repos to EDS](../../c-azure-devops-and-github/ci-cd/azure-devops.md#4-connect-azure-repos-to-eds) |
| Service hooks, with Cloud Manager | **Project settings > Service hooks** | Four events are configured, without failed deliveries | [Model A: Cloud Manager](../../c-azure-devops-and-github/ci-cd/azure-devops.md#model-a-cloud-manager) |
| Pipeline secrets | **Pipelines > Edit > Variables** | Every token is a secret value | [Token management](../../c-azure-devops-and-github/ci-cd/azure-devops.md#token-management) |

<Figure caption="The latest run on main succeeded. Illustration.">

![Illustration of the Pipelines page, with EDS CI and EDS mirror both succeeded on main](./img/az-pipelines.png)

</Figure>

<Figure caption="The required branch policies. Illustration.">

![Illustration of the branch policies for main, with minimum reviewers, comment resolution and build validation turned on](./img/az-policies.png)

</Figure>

<Figure caption="The four service hook events. Illustration.">

![Illustration of the Service hooks page, listing code pushed and three pull request events as enabled](./img/az-hooks.png)

</Figure>

<Figure caption="A secret variable does not display its value. Illustration.">

![Illustration of pipeline variables, with the value of GITHUB_TOKEN hidden](./img/az-variables.png)

</Figure>

</TabItem>
<TabItem value="github" label="GitHub">

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Organisation | The repository address | An organisation owns the repository, not a personal account | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| People | Organisation: **People** | Two people are owners, and leavers are removed | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| Repository access | **Settings > Collaborators and teams** | Developers have **Write**, and only administrators have **Admin** | [Platform accounts](../../c-azure-devops-and-github/code-repository/platform-accounts.md#procedure) |
| Repository | **Code** | `blocks`, `scripts` and `styles` are on `main`. The repository is private, unless the code may be public. | [Create the repository](../../c-azure-devops-and-github/code-repository/create-the-repository.md) |
| CI workflow | **Actions** | The latest run on `main` succeeded, and linting runs on every pull request | [Configure the CI workflow](../../c-azure-devops-and-github/ci-cd/github.md#2-configure-the-ci-workflow) |
| Branch protection | **Settings > Rules > Rulesets** | The ruleset is **Active** on `main`. It requires one approval and the `build` check, and blocks force pushes. | [Protect the main branch](../../c-azure-devops-and-github/ci-cd/github.md#3-protect-the-main-branch) |
| GitHub plan | Organisation: billing settings | For a private repository, the plan enforces rulesets. The free plan does not. | [Branches and protection](../../c-azure-devops-and-github/code-repository/branches.md#protect-main) |
| AEM Code Sync | [App page](https://github.com/apps/aem-code-sync): **Configure** | **Only select repositories** is chosen, with the site repository | [Install AEM Code Sync](../../d-eds-configuration/connect-the-site/install-aem-code-sync.md) |
| Workflow secrets | **Settings > Secrets and variables > Actions** | Every credential used by a workflow is stored here | [Secrets](../../c-azure-devops-and-github/ci-cd/github.md#secrets) |

<Figure caption="The latest run on main succeeded. Illustration.">

![Illustration of the Actions tab, with successful Build runs on main and on a pull request](./img/gh-actions.png)

</Figure>

<Figure caption="The required ruleset. Illustration.">

![Illustration of an active ruleset for main, with pull request, status check, force push and deletion rules on](./img/gh-ruleset.png)

</Figure>

<Figure caption="AEM Code Sync has access to the site repository only. Illustration.">

![Illustration of the AEM Code Sync app settings, with only the example site repository selected](./img/gh-app.png)

</Figure>

</TabItem>
</Tabs>

## Verification

Agree this test with the team, and use a test branch:

1. Push a small change to the branch. Its preview URL displays the change.
2. Open a pull request with a deliberate linting error. The merge is blocked.
3. Close the pull request and delete the branch.

If the preview does not update, see [Verify the connection](../../d-eds-configuration/connect-the-site/check-the-connection.md#troubleshooting). If the merge is not blocked, record a **High** finding.

## Next step

[Audit EDS and the CDN](./eds-and-cdn.md)
