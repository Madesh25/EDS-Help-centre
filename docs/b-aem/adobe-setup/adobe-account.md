---
title: Adobe account and Admin Console
sidebar_position: 1
description: Adobe ID creation, organisation access and administrator verification.
tags: [Adobe account, Access]
---

**Outcome:** you can sign in to Adobe, and the organisation has a verified system administrator.

## Account types

| Type | Managed by | Use |
|---|---|---|
| **Adobe ID** (personal) | The individual | Evaluation, or before company sign-in is configured |
| **Enterprise ID** | The organisation | Accounts created by administrators |
| **Federated ID** | The organisation, through single sign-on | Recommended for companies. Users sign in with their company password. |

## Create an Adobe account

Skip this procedure if your company already provides an Adobe sign-in.

1. Open [account.adobe.com](https://account.adobe.com/) and select **Create an account**.
2. Enter your work email address, name and password.
3. Enter the verification code that Adobe sends by email.
4. In the account's security settings, enable two-step verification.

**Expected result:** you can sign in at [account.adobe.com](https://account.adobe.com/).

An Adobe account is free, and is sufficient for [Document Authoring](https://da.live/). It does not include AEM.

## Obtain AEM as a Cloud Service

AEM as a Cloud Service has no self-service registration. It requires a contract with Adobe.

1. Ask your procurement team or Adobe account manager whether the company has a contract that includes **AEM as a Cloud Service** and **Edge Delivery Services**.
2. If it does, ask who the system administrator is, and request access from that person.
3. If it does not, request it through the Adobe account manager.

After the contract is signed, Adobe sends a welcome email to the system administrator named in it.

## Open the Admin Console

Performed by the system administrator:

1. Select **Get started** in the welcome email, or open [adminconsole.adobe.com](https://adminconsole.adobe.com/).
2. Sign in. The **Overview** page opens.
3. If you belong to several organisations, select the organisation name at the top right, and choose the correct one.

<Figure caption="The Admin Console overview, with the organisation's products and users. Source: Adobe.">

![The Admin Console Overview page, with cards for Products and services, Users, Quick links and Helpful resources](./img/admin-console.png)

</Figure>

4. Under **Products and services**, confirm that **Adobe Experience Manager as a Cloud Service** is listed.

## Verify the administrator role

1. In the **Users** card, select **Administrators**.
2. Search for your email address.
3. Confirm that **Admin role** shows **System**.

<Figure caption="The System role identifies a system administrator. Source: Adobe.">

![The Administrators page, with a search for an email address and the value System in the Admin role column](./img/system-administrator.png)

</Figure>

4. Add a second system administrator with **Add Admin**, so that access is not lost if one person leaves.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| "You do not have access" in the Admin Console | You are not an administrator of the organisation. Ask an existing system administrator. |
| The AEM product is not listed | Check the selected organisation. If it is correct, confirm the contract with Adobe. |
| The welcome email has not arrived | Check the spam folder, then open the Admin Console directly. If access is refused, contact the Adobe account manager. |
| You are asked to choose between a personal and a company account | Select the company account. |

## Next step

- **Document-based authoring without Cloud Manager:** [Authoring setup](../authoring-setup/index.md)
- **All other projects:** [Cloud Manager access](./cloud-manager-access.md)

## References

- [Onboarding journey for AEM as a Cloud Service](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/onboarding/journey/overview), in Adobe's documentation
