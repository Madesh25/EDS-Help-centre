---
title: CI/CD with Azure DevOps
sidebar_position: 1
description: Azure Repos, Azure Pipelines, branch policies and code synchronisation to EDS.
tags: [CI/CD, Azure DevOps, Cloud Manager]
---

**Outcome:** Azure Repos is the source of record, pull requests are validated by Azure Pipelines, and approved changes are released to the live site on merge.

## Integration models

The AEM Code Sync app supports github.com only. Azure Repos requires one of the following models.

<Figure caption="Integration models for Azure Repos.">

![Model A, recommended: Azure Repos sends service hook events to Cloud Manager, which synchronises the code to EDS. Model B: Azure Pipelines mirrors every branch to a GitHub repository, where AEM Code Sync sends the code to EDS.](./img/azure-models.svg)

</Figure>

| | Model A: Cloud Manager | Model B: GitHub mirror |
|---|---|---|
| **Mechanism** | Bring your own Git (BYO Git) | A pipeline that pushes each branch to GitHub |
| **Requirements** | A Cloud Manager program with Edge Delivery Services | A GitHub repository and access token |
| **Supported by Adobe** | Yes | AEM Code Sync is supported. The mirror pipeline is maintained by the project. |
| **Recommended when** | Cloud Manager is available | Cloud Manager is not available, and GitHub is permitted as a mirror |

:::note[Confirm availability]
Cloud Manager supports Azure DevOps Services (`dev.azure.com`). Azure DevOps Server, the self-hosted version, is not listed as supported. Confirm the availability of BYO Git for the program with Adobe before planning the project.
:::

## Prerequisites

- An Azure DevOps project, with permission to manage repositories, pipelines, branch policies and service hooks.
- Access to run pipelines on Microsoft-hosted or self-hosted agents.
- **Model A:** access to Cloud Manager, an EDS site registered in the configuration service, and a site administrator.
- **Model B:** a GitHub organisation, with permission to install the AEM Code Sync app.

## 1. Create the repository

1. In Azure DevOps, open **Repos > Files**, open the repository selector and select **Import repository**.
2. Enter the URL of the [boilerplate](../code-repository/create-the-repository.md#choose-the-boilerplate) for the authoring approach.
3. Clone the new repository:

   ```bash
   git clone https://dev.azure.com/<organisation>/<project>/_git/<repo>
   ```

4. On a branch, delete the template maintenance files. GitHub removes them automatically, but Azure DevOps does not:
   - `.github/workflows/cleanup-on-create.yaml`
   - `.github/workflows/sync-block-collection.yaml`, if present
   - `sync-block-collection.sh`, if present
   - `.renovaterc.json` and `CHANGELOG.md`, if present
5. In `README.md`, `AGENTS.md` and `.github/pull_request_template.md`, replace `{repo}` and `{owner}` with the EDS site and organisation names.
6. Merge the branch to `main`.

**Expected result:** the `blocks`, `scripts` and `styles` folders are present on `main`.

## 2. Create the CI pipeline

1. On a feature branch, create the pipeline definition:

   ```yaml title=".azuredevops/ci.yml"
   trigger:
     branches:
       include:
         - main

   pool:
     vmImage: ubuntu-latest

   steps:
     - task: UseNode@1
       displayName: Install Node.js
       inputs:
         version: '24.x'

     - script: npm ci
       displayName: Install dependencies

     - script: npm run lint
       displayName: Run linting
   ```

2. For Universal Editor projects, add the [generated file check](./quality-gates.md#generated-files) as a final step.
3. Commit the file and push the branch.
4. Open **Pipelines**, select **New pipeline**, then select **Azure Repos Git** and the repository.
5. Select **Existing Azure Pipelines YAML file**, then the branch and the file path.
6. Save the pipeline, rename it to `EDS CI`, and run it on the feature branch.
7. Merge the file to `main` through a pull request.

The boilerplate `.hlxignore` file excludes folders that start with a full stop, so the pipeline definition is not served publicly.

**Expected result:** the pipeline run succeeds, and all steps are complete.

## 3. Configure branch policies

Azure Repos does not support `pr` triggers in YAML. Pull request validation is configured as a branch policy.

1. Open **Project settings > Repositories**, select the repository, then open **Policies**.
2. Under **Branch policies**, select `main`.
3. Enable the following policies:

   | Policy | Setting |
   |---|---|
   | Require a minimum number of reviewers | At least 1. Do not allow requestors to approve their own changes. |
   | Check for linked work items | Required, where the project tracks work in Azure Boards |
   | Check for comment resolution | Required |

4. Under **Build Validation**, add a policy:

   | Field | Value |
   |---|---|
   | Build pipeline | `EDS CI` |
   | Trigger | Automatic |
   | Policy requirement | Required |
   | Build expiration | Immediately when `main` is updated |

5. Save the policy.
6. In the security settings of the `main` branch, confirm that **Bypass policies when pushing** and **Force push** are not allowed for contributors.

**Expected result:** a direct push to `main` is rejected, and a pull request cannot be completed until the pipeline succeeds and a reviewer approves.

## 4. Connect Azure Repos to EDS

Complete the procedure for the selected model.

### Model A: Cloud Manager

**Register the repository**

1. In Azure DevOps, create a personal access token (PAT) with the following scopes: **Code (Read)**, **Code (Status)** and **Pull Request Threads (Read & write)**. Use a service account, and record the expiry date.
2. In [Cloud Manager](https://my.cloudmanager.adobe.com/), open the program and select **Repositories > Add Repository**.
3. Select **Private Repository**. Enter a name and the repository URL, select **Azure DevOps** as the type, and save.
4. In the ownership validation dialog, add the access token and select **Validate**.

**Expected result:** the repository status is `READY`.

**Configure the service hooks**

1. In Cloud Manager, open the repository menu and select **Config Webhook**.
2. Copy the webhook URL. Replace the `api_key` value with the API key of an [Adobe Developer Console integration project](https://developer.adobe.com/experience-cloud/cloud-manager/guides/getting-started/create-api-integration).
3. Generate the webhook secret, and store it in the company password manager.
4. In Azure DevOps, open **Project settings > Service hooks** and create a **Web Hooks** subscription for each of the following events:
   - Code pushed
   - Pull request created
   - Pull request updated
   - Pull request commented on
5. In each subscription, filter by the site repository and enter:

   | Field | Value |
   |---|---|
   | URL | The webhook URL, with the API key |
   | Basic authentication username | `cloudmanager` |
   | Basic authentication password | The webhook secret |

6. Test each subscription, then save it.

**Connect the EDS site**

1. In Cloud Manager, open the **Program Overview** page and select the **Edge Delivery** tab. If the site is not listed, [add it to Cloud Manager](../../d-eds-configuration/connect-the-site/add-to-cloud-manager.md).
2. Open the menu of the site and select **Bring your own Git**.
3. Select the repository, then **Confirm**. Cloud Manager displays a secret token once.
4. Add the token to the site configuration, following Adobe's [BYO Git guide](https://www.aem.live/developer/byo-git). The guide also defines the code source settings for the site.
5. Open the menu of the site again, select **Sync code**, choose `main` and select **Sync**.

After the initial synchronisation, each commit on any branch is synchronised automatically. Reconfiguring the site generates a new token, which must be added to the site configuration again.

For further detail, see Adobe's guides to [external repositories](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/managing-code/external-repositories) and [EDS sites with BYO Git](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/edge-delivery-sites/config-edge-delivery-site-with-byog).

### Model B: GitHub mirror

**Prepare GitHub**

1. Create an empty GitHub repository, without a README file.
2. Using a service account, create a fine-grained personal access token restricted to this repository, with **Contents** and **Workflows** set to **Read and write**.

**Create the mirror pipeline**

1. On a feature branch in Azure Repos, create the pipeline definition:

   ```yaml title=".azuredevops/mirror.yml"
   trigger:
     batch: true
     branches:
       include:
         - '*'

   pool:
     vmImage: ubuntu-latest

   steps:
     - checkout: self
       fetchDepth: 0

     - script: |
         git push "https://x-access-token:${GITHUB_TOKEN}@github.com/<owner>/<repo>.git" \
           "HEAD:${BUILD_SOURCEBRANCH}"
       displayName: Mirror branch to GitHub
       env:
         GITHUB_TOKEN: $(GITHUB_TOKEN)
   ```

2. Create a pipeline from this file, as in step 2, and name it `EDS mirror`.
3. Edit the pipeline and select **Variables**. Add `GITHUB_TOKEN` with the token value, and select **Keep this value secret**.
4. Merge the file to `main`, and confirm that `main` appears in the GitHub repository.
5. [Install AEM Code Sync](../../d-eds-configuration/connect-the-site/install-aem-code-sync.md) on the GitHub repository, then push a change to `main` to start the first synchronisation.
6. In GitHub, add a ruleset that restricts updates on all branches to the service account.

The mirror has the following constraints:

- Azure Repos remains the source of record. Do not commit to the GitHub repository.
- Deleted branches and force pushes are not mirrored. Delete obsolete branches in GitHub manually.
- A branch is mirrored only if it contains `.azuredevops/mirror.yml`. Update older branches from `main`.

## 5. Release a change

1. Create a feature branch, commit the change and push the branch.
2. Validate the change on the branch preview URL:

   ```text
   https://<branch>--<site>--<org>.aem.page
   ```

   For Model A, `<site>` and `<org>` are the names in the EDS configuration. For Model B, they are the GitHub repository and owner.
3. Create a pull request to `main` in Azure Repos, and include the preview URL.
4. Confirm that build validation has succeeded, and obtain an approval.
5. Select **Complete**. **Squash commit** is recommended.
6. Verify the change at `https://main--<site>--<org>.aem.live`.

## Verification

- [ ] `https://main--<site>--<org>.aem.page/styles/styles.css` returns the current stylesheet.
- [ ] A push to a feature branch updates its preview URL.
- [ ] A deliberate linting error on a test branch blocks the pull request.
- [ ] A direct push to `main` is rejected.
- [ ] A merged change is present on the live site.

## Rollback

1. Open the completed pull request in Azure DevOps and select **Revert**.
2. Create a pull request from the revert branch.
3. Obtain an approval, complete the pull request and verify the live site.

For content and shared fragments, see [Roll back a change](../../e-development/release/roll-back.md).

## Token management

| Credential | Used by | Effect of expiry |
|---|---|---|
| Azure DevOps PAT | Cloud Manager (Model A) | Repository access and status checks fail |
| Webhook secret | Service hooks (Model A) | Events are rejected |
| BYO Git token | EDS site configuration (Model A) | Code synchronisation fails |
| GitHub token | Mirror pipeline (Model B) | The mirror pipeline fails |

Assign an owner to each credential, and schedule its renewal before the expiry date.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| "No hosted parallelism has been purchased or granted" | The organisation has no Microsoft-hosted agent capacity. Request the free grant, purchase capacity or use a self-hosted agent. |
| The pipeline does not run on a pull request | Confirm the build validation policy. YAML `pr` triggers have no effect in Azure Repos, and draft pull requests do not start automatic validation. |
| The repository status in Cloud Manager is not `READY` | Check the repository URL, the PAT scopes and the PAT expiry date, then validate again. |
| A push does not update the preview (Model A) | Review the service hook history for failed requests. Confirm the API key, username and secret, then use **Sync code**. |
| Synchronisation reports a 401 error (Model A) | The token in the EDS site configuration is not valid. Repeat **Connect the EDS site**. |
| The mirror push is rejected with a `workflow` error (Model B) | The GitHub token does not have the **Workflows** permission. |
| The mirror push is rejected as non-fast-forward (Model B) | The branch was force-pushed, or was changed in GitHub. Delete the branch in GitHub and run the pipeline again. |
| The mirror pipeline succeeds, but the preview is not updated (Model B) | Confirm that AEM Code Sync has access to the GitHub repository. |

## Related sections

- [Quality gates](./quality-gates.md)
- [Secrets, files and access](../../g-cdn-and-go-live/security/secrets-and-access.md)
