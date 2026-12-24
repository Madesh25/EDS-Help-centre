---
title: Platform accounts
sidebar_position: 1
description: Account, organisation, project and user setup in Azure DevOps or GitHub.
toc_max_heading_level: 2
tags: [Azure DevOps, GitHub, Access, Repository]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Outcome:** the organisation that holds the code exists, and every developer can sign in to it.

If the company already uses Azure DevOps or GitHub, do not create a new organisation. Request access from its administrator, then continue with [Verification](#verification).

## Choose the platform

| | Azure DevOps | GitHub |
|---|---|---|
| **Select when** | The company manages code and pipelines in Microsoft Azure | The company uses GitHub, or has no existing platform |
| **Sign-in** | Microsoft work account | GitHub account |
| **Connection to EDS** | Cloud Manager or a GitHub mirror | AEM Code Sync app |
| **Structure** | Organisation, project, repository | Organisation, repository |

For a full comparison, see [CI/CD](../ci-cd/index.md#platform-comparison).

## Procedure

<Tabs groupId="ci-platform">
<TabItem value="azure" label="Azure DevOps" default>

### Create the organisation

1. Open [dev.azure.com](https://dev.azure.com/) and sign in with your Microsoft work account.
2. Select **New organization**.
3. Enter the name and select the region for the data. Select an Azure subscription if billing is requested.
4. Select **Continue**.

**Expected result:** the organisation opens at `https://dev.azure.com/<organisation>`.

### Create the project

A project contains the repositories, pipelines and work items.

1. In the organisation, select **New project**.
2. Enter a project name.
3. Set the visibility to **Private**.
4. Under **Advanced**, confirm that version control is **Git**.
5. Select **Create**.

<Figure caption="The settings of a new project. Source: Microsoft.">

![The Create new project window in Azure DevOps, with a project name, the visibility set to Private and version control set to Git](./img/azure-create-project.png)

</Figure>

### Add the team

1. Open **Organization settings > Users** and select **Add users**.
2. Enter the email addresses.
3. Set the access level to **Basic**. The **Stakeholder** level has no access to repositories in a private project.
4. Select the project, and the **Project Contributors** group.
5. Select **Add**.

Add the tech lead to the **Project Administrators** group, because branch policies and service hooks require it.

### Confirm the pipeline capacity

1. Open **Organization settings > Parallel jobs**.
2. Confirm that at least one Microsoft-hosted or self-hosted job is available for private projects.

A new organisation can have no capacity. In that case, purchase a job, request the free grant from Microsoft or register a self-hosted agent. Do this early, because a request can take several working days.

</TabItem>
<TabItem value="github" label="GitHub">

### Create the account

1. Open [github.com](https://github.com/) and select **Sign up**.
2. Enter your work email address, a password and a user name.
3. Confirm the email address with the code that GitHub sends.
4. In **Settings > Password and authentication**, enable two-factor authentication.

If the company manages GitHub accounts centrally, use the account that it provides.

### Create the organisation

Use an organisation instead of a personal account, so that the code does not depend on one person.

1. Open **Settings > Organizations** and select **New organization**.
2. Select a plan and follow the prompts.
3. Use a short name in lower-case letters, digits and hyphens. It becomes `<owner>` in every EDS URL.

Confirm that the plan supports rulesets for private repositories, because [branch protection](./branches.md#protect-main) depends on them.

### Add the team

1. In the organisation, open **People** and select **Invite member**.
2. Enter the user name or email address of each person.
3. Assign the **Member** role. Limit the **Owner** role to two people, who also approve the AEM Code Sync app.
4. After the repository is created, open its **Settings > Collaborators and teams** and give developers the **Write** role.

</TabItem>
</Tabs>

## Verification

- Every developer can open the organisation or project.
- The tech lead can open the project settings (Azure DevOps) or organisation settings (GitHub).
- The organisation name is recorded.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| You cannot create an Azure DevOps organisation | Company policy may restrict this. Request an organisation or project from the Azure administrator. |
| **Repos** is not in the Azure DevOps menu | The access level is **Stakeholder**. Change it to **Basic**. |
| "No hosted parallelism has been purchased or granted" | See [Confirm the pipeline capacity](#procedure) on the Azure DevOps tab. |
| The GitHub invitation has not arrived | Open `https://github.com/orgs/<owner>/invitation` while signed in. |
| Access is lost after joining a GitHub organisation | The organisation may require two-factor authentication. Enable it, then request a new invitation. |

## Next step

[Development environment](./development-environment.md)

## References

- [Create an organization](https://learn.microsoft.com/azure/devops/organizations/accounts/create-organization), in Microsoft's documentation
- [Create a new organization from scratch](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/creating-a-new-organization-from-scratch), in GitHub's documentation
