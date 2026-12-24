---
title: Add the site to Cloud Manager
sidebar_position: 4
description: Registration and ownership verification of an EDS site in Cloud Manager.
tags: [Cloud Manager, Azure DevOps, CDN]
---

Adding the site to Cloud Manager links it to the program. It is required for:

- [Azure Repos through Cloud Manager](../../c-azure-devops-and-github/ci-cd/azure-devops.md#model-a-cloud-manager)
- the [Adobe-managed CDN](../../g-cdn-and-go-live/cdn/adobe-managed-cdn.md)

Other projects can omit this procedure.

## Prerequisites

- A program that includes Edge Delivery Services. See [Program and environment](../../b-aem/adobe-setup/program-and-environment.md).
- The **Business Owner** profile.
- Permission to merge a change to `main`.

## Procedure

1. In [Cloud Manager](https://my.cloudmanager.adobe.com/), open the program.
2. In the side menu, under **Services**, select **Edge Delivery Sites**, then **Add Edge Delivery site**.

   <Figure caption="The Edge Delivery Sites page. Source: Adobe.">

   ![The Edge Delivery Sites page in Cloud Manager, with the menu entry and the Add Edge Delivery site button marked](./img/add-edge-delivery-site.png)

   </Figure>

3. Complete the fields:

   | Field | Value |
   |---|---|
   | Site name | A unique name in Cloud Manager |
   | Edge Delivery origin | `https://main--<repo>--<owner>.aem.live` |
   | Site description | Optional |

4. Select **Add**. Cloud Manager displays a verification code.
5. In the repository, create the file `well-known/adobe/cloudmanager-challenge.txt` and paste the code into it. The path does not start with a full stop.
6. Merge the file to `main` through a pull request.
7. In Cloud Manager, select **Verify**.

**Expected result:** the site status is **Verified**.

:::note[Azure Repos through Cloud Manager]
The verification file must be available on the EDS site. If the first code synchronisation depends on this registration, confirm the sequence with Adobe when requesting access to BYO Git.
:::

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Verification fails | Open `https://main--<repo>--<owner>.aem.live/well-known/adobe/cloudmanager-challenge.txt`. If it is not found, check the path and that the code has synchronised. |
| The file is not found on a protected site | Site authentication prevents the check. Disable it, verify, then enable it again. |
| **Edge Delivery Sites** is not in the menu | The program does not include Edge Delivery Services. |

## Next step

[Verify the connection](./check-the-connection.md)
