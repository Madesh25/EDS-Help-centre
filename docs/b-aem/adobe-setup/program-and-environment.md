---
title: Program and environment
sidebar_position: 3
description: Creation of a Cloud Manager program and AEM environments.
tags: [Cloud Manager, Environments]
---

**Outcome:** a program that includes Edge Delivery Services, with a running AEM environment.

Adobe may have created the program and environments when the contract started. If the project's program is already on the **My Programs** page, check that it includes Edge Delivery Services, then continue with [AEM user access](./aem-user-access.md).

## Prerequisites

- You have the **Business Owner** profile. See [Cloud Manager access](./cloud-manager-access.md).
- The program name, environment names and hosting region are agreed.

## Program types

| | Sandbox | Production |
|---|---|---|
| **Use** | Training, demonstrations and evaluation | Live websites |
| **Environments** | One development environment, created automatically | Production and stage as a pair, plus development, as licensed |
| **Custom domain** | Not available | Available |
| **Inactivity** | Hibernates after eight hours. Deleted after three months of hibernation. | Always running |

## Create the program

1. In [Cloud Manager](https://my.cloudmanager.adobe.com/), select **Add Program**.
2. Enter a program name.
3. Select **Set up a sandbox** or **Set up for production**, then **Continue**.

   <Figure caption="Choose the program type. Source: Adobe.">

   ![The Let's create your Program window, with a program name and the options Set up a sandbox and Set up for production](./img/create-program.png)

   </Figure>

4. For a production program, select the security options agreed with your security team, then **Continue**.
5. In **Solutions & Add-ons**, select the following:
   - **Edge Delivery Services**, for every project
   - **Sites**, for Universal Editor projects

   A sandbox includes both automatically.

   <Figure caption="Edge Delivery Services is at the end of the list. Source: Adobe.">

   ![The Solutions and Add-ons step for a production program, with Edge Delivery Services selected](./img/select-solutions.png)

   </Figure>

6. For a production program, complete the remaining steps, such as the go-live date. The date is informative and can be changed later.
7. Select **Create**.

**Expected result:** the program appears on the **My Programs** page. A sandbox shows its setup progress, and its development environment is ready when the setup is complete.

## Create an environment

This procedure applies to production programs. A sandbox already has its environment.

1. Open the program. On the **Program Overview** page, find the **Environments** card and select **Add Environment**.

   <Figure caption="The Environments card of a new program. Source: Adobe.">

   ![The Program Overview page in Cloud Manager, with an Environments card that says No environments available and an Add Environment button](./img/environments-card.png)

   </Figure>

2. Select the environment type. Create **Development** first. Create **Production + Stage** before launch.
3. Enter a name and description.
4. Select the region closest to your authors. **The region cannot be changed later.**

   <Figure caption="The settings of a new environment. Source: Adobe.">

   ![The Add environment window, with the types Production and Stage, Development and Rapid Development, a name, a description and a primary region](./img/add-environment.png)

   </Figure>

5. Select **Save**.

**Expected result:** the environment is listed with the status **Running**. Creation can take some time.

## Record the author address

1. In the **Environments** card, find the environment's author link.
2. Record the address. It has the following format:

   ```text
   https://author-p12345-e67890.adobeaemcloud.com
   ```

   `p12345` is the program ID, and `e67890` is the environment ID.

This address is the `<aem-author>` value used in [Connect the content source](../../d-eds-configuration/connect-the-site/connect-the-content-source.md).

## Troubleshooting

| Symptom | Resolution |
|---|---|
| **Edge Delivery Services** is not in the solution list | The licence does not include it, or it is assigned to another program. Contact the Adobe account manager. |
| **Add Environment** is disabled | You lack permission, or all licensed environments are in use. |
| The sandbox does not open | It is hibernated. A user with the **Developer** profile can de-hibernate it. |
| The environment stays in the **Creating** status | Wait, then reload the page. If it does not complete, open a support case in the Admin Console, under **Support**. |

## Next step

[AEM user access](./aem-user-access.md)

## References

- [Create environments](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/onboarding/journey/create-environments), in Adobe's documentation
