---
title: AEM user access
sidebar_position: 4
description: AEM product profiles, first sign-in and initial checks.
tags: [Access, Roles, Universal Editor]
---

**Outcome:** administrators and authors can sign in to the AEM author environment.

A Cloud Manager profile does not give access to AEM. Each environment has its own AEM profiles.

## Prerequisites

- The environment is running. See [Program and environment](./program-and-environment.md).
- You are a system administrator with the **Business Owner** profile.

## AEM profiles

| Profile | Permissions | Assign to |
|---|---|---|
| **AEM Administrators** | Full administration of the environment | AEM administrator, tech lead |
| **AEM Users** | Basic access, extended by AEM groups | Content authors |

:::danger[Do not rename or delete these profiles]
Changes to the names of **AEM Administrators** and **AEM Users** can prevent everyone from signing in.
:::

## Assign the profiles

1. In Cloud Manager, open the program. In the **Environments** card, open the menu of the environment and select **Manage Access**.

   <Figure caption="Manage Access opens the correct product page in the Admin Console. Source: Adobe.">

   ![The Environments card in Cloud Manager, with the menu of an environment open and Manage Access marked](./img/manage-access.png)

   </Figure>

2. In the Admin Console, select **AEM Administrators** or **AEM Users** for the **author** instance.

   <Figure caption="The two AEM profiles of an environment. Source: Adobe.">

   ![The product profiles of an AEM author environment in the Admin Console, listing AEM Administrators and AEM Users](./img/aem-profiles.png)

   </Figure>

3. Select **Add User**, enter the email address and save.
4. Repeat for each user and each environment.

## Sign in to AEM

1. In Cloud Manager, open the program and select the author link in the **Environments** card, or open the recorded author address.

   <Figure caption="The author link of each environment. Source: Adobe.">

   ![The Environments card, with an arrow that points to the author address of an environment](./img/author-link.png)

   </Figure>

2. Select **Sign in with Adobe**.
3. Bookmark the address for later use.

**Expected result:** the AEM start page opens, with **Sites** and **Assets** in the navigation.

## Give authors permission to edit

Members of **AEM Users** have limited permissions. An AEM administrator extends them:

1. Each user signs in once, so that AEM creates the account.
2. In AEM, open **Tools > Security > Groups**.
3. Open the **content-authors** group, or the group that the project uses.
4. On the **Members** tab, add the users, then save.

For larger teams, create a user group in the Admin Console, and add that group in AEM instead of individual users.

## Check the initial configuration

Performed by an AEM administrator, for Universal Editor projects:

- [ ] Under the **Help** icon, **About Adobe Experience Manager** shows release 2026.4 or later.
- [ ] **Sites** opens, and **Create** is available.
- [ ] **Tools > Cloud Services > Edge Delivery Services Configuration** is available.
- [ ] An author can open **Sites** and **Assets** with their own account.

The EDS site itself is created later, in [Create the site in AEM](../../d-eds-configuration/connect-the-site/create-the-aem-site.md), because it requires the code repository.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Sign-in fails after the profile was assigned | Wait a few minutes, sign out of all Adobe sites, then sign in again. |
| The start page opens, but **Sites** is empty or read-only | The user is not in an authoring group. See [Give authors permission to edit](#give-authors-permission-to-edit). |
| The page does not load | A sandbox may be hibernated, or the company network may block `adobeaemcloud.com`. |
| The AEM release is earlier than 2026.4 | Update the environment in Cloud Manager, or ask Adobe support. |

## Next step

[Authoring setup](../authoring-setup/index.md)

## References

- [Assign AEM product profiles](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/onboarding/journey/assign-profiles-aem), in Adobe's documentation
