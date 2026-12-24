---
title: Cloud Manager access
sidebar_position: 2
description: Assignment of Cloud Manager product profiles and first sign-in.
tags: [Cloud Manager, Access, Roles]
---

**Outcome:** the project team can sign in to Cloud Manager with the correct roles.

## Prerequisites

- You are a system administrator. See [Verify the administrator role](./adobe-account.md#verify-the-administrator-role).
- You have the name, email address and project role of each team member.

## Product profiles

| Profile | Permissions | Assign to |
|---|---|---|
| **Business Owner** | Creates programs and manages environments | System administrator, product owner |
| **Deployment Manager** | Creates and runs pipelines | Tech lead, release manager |
| **Developer** | Works with the repositories | Developers |

One person can have several profiles. Assign only those that the role requires.

<Figure caption="The Cloud Manager product profiles in the Admin Console. Source: Adobe.">

![The Cloud Manager page in the Admin Console, listing Business Owner, Deployment Manager, Developer, Integrations and Program Manager](./img/cloud-manager-profiles.png)

</Figure>

## Assign the profiles

1. In the [Admin Console](https://adminconsole.adobe.com/), open the **Users** tab and select **Add User**.

   <Figure caption="Add users from the Users tab. Source: Adobe.">

   ![The Users page in the Admin Console, with the Users tab and the Add User button marked](./img/add-user.png)

   </Figure>

2. Enter the email address. Select **Federated ID** if the company uses single sign-on, otherwise **Adobe ID**.
3. Under **Select products or user groups**, select the plus button.
4. Select **Adobe Experience Manager as a Cloud Service**, then **Cloud Manager**, then the profiles.

   <Figure caption="Select the product first, then the profiles. Source: Adobe.">

   ![The Add users to your team window, with the product selected and a list of Cloud Manager profiles with check boxes](./img/assign-profile.png)

   </Figure>

5. Select **Save**. Adobe sends the user an invitation by email.
6. Assign **Business Owner** to yourself as well.
7. Repeat for each team member.

## Sign in to Cloud Manager

A system administrator with the **Business Owner** profile must sign in first. Until then, other business owners cannot create programs.

1. Open [my.cloudmanager.adobe.com](https://my.cloudmanager.adobe.com/).
2. Sign in, and confirm the organisation name at the top right.

## Verification

- The **My Programs** page opens.
- **Add Program** is available to business owners.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Cloud Manager reports no access | Confirm that a Cloud Manager profile is assigned in the selected organisation, then sign out and sign in again. |
| **Add Program** is not available | The user needs the **Business Owner** profile. |
| The user has not received an invitation | Check the email address in the Admin Console, then ask the user to open Cloud Manager directly. |

## Next step

[Program and environment](./program-and-environment.md)
