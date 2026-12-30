---
title: Audit Adobe and AEM
sidebar_position: 2
description: Checks for the Admin Console, Cloud Manager and the AEM author environment.
tags: [Audit, Adobe account, Cloud Manager, Universal Editor]
---

**Outcome:** the status of the Adobe accounts, program, environments and AEM site is recorded.

Document-based projects without Cloud Manager can omit this page.

## Admin Console and Cloud Manager

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| System administrators | Admin Console: **Users > Administrators** | At least two people have the **System** role | [Verify the administrator role](../../b-aem/adobe-setup/adobe-account.md#verify-the-administrator-role) |
| Cloud Manager roles | Admin Console: the Cloud Manager product | Business Owner, Deployment Manager and Developer are assigned to the correct people | [Assign the profiles](../../b-aem/adobe-setup/cloud-manager-access.md#assign-the-profiles) |
| Leavers | Admin Console: **Users** | No former team member has access | [Control access](../../g-cdn-and-go-live/security/secrets-and-access.md#control-access) |
| Program | Cloud Manager: **My Programs** | The program includes Edge Delivery Services and, for Universal Editor, Sites | [Create the program](../../b-aem/adobe-setup/program-and-environment.md#create-the-program) |
| Environments | **Program Overview**: **Environments** card | Development, and Production + Stage, are **Running** | [Create an environment](../../b-aem/adobe-setup/program-and-environment.md#create-an-environment) |
| EDS site | **Services > Edge Delivery Sites** | The site is **Verified**, where BYO Git or the Adobe-managed CDN is used | [Add the site to Cloud Manager](../../d-eds-configuration/connect-the-site/add-to-cloud-manager.md) |

<Figure caption="The Admin role column shows System for each system administrator. Source: Adobe.">

![The Administrators page in the Admin Console, with the value System in the Admin role column](../../b-aem/adobe-setup/img/system-administrator.png)

</Figure>

<Figure caption="Open each Cloud Manager profile to review its users. Source: Adobe.">

![The Cloud Manager product profiles in the Admin Console, including Business Owner, Deployment Manager and Developer](../../b-aem/adobe-setup/img/cloud-manager-profiles.png)

</Figure>

<Figure caption="The Status column of the Edge Delivery Sites page shows Verified. Source: Adobe.">

![The Edge Delivery Sites page in Cloud Manager, listing three sites with the status Verified](../../d-eds-configuration/connect-the-site/img/add-edge-delivery-site.png)

</Figure>

## AEM author

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| User access | Cloud Manager: environment menu, **Manage Access** | **AEM Administrators** and **AEM Users** contain the correct people | [AEM user access](../../b-aem/adobe-setup/aem-user-access.md#assign-the-profiles) |
| AEM release | **Help** icon: **About Adobe Experience Manager** | Release 2026.4 or later | [Check the initial configuration](../../b-aem/adobe-setup/aem-user-access.md#check-the-initial-configuration) |
| Site | **Sites** | The site is listed, with an `index` page | [Create the site](../../d-eds-configuration/connect-the-site/create-the-aem-site.md#create-the-site) |
| Author permission | A test page, opened by an author | The author can edit with their own account | [Give authors permission to edit](../../b-aem/adobe-setup/aem-user-access.md#give-authors-permission-to-edit) |
| EDS connection | **Tools > Cloud Services > Edge Delivery Services Configuration**, **Authentication** tab | The technical account ID is listed at tools.aem.live as **Config Admin** | [Authorise AEM to publish](../../d-eds-configuration/connect-the-site/create-the-aem-site.md#authorise-aem-to-publish-to-eds) |

<Figure caption="Both AEM profiles are listed for the author instance. Source: Adobe.">

![The Admin Console page of an AEM author environment, listing AEM Administrators and AEM Users](../../b-aem/adobe-setup/img/aem-profiles.png)

</Figure>

<Figure caption="The project site is listed, with an index page. Illustration.">

![Illustration of the Sites page in AEM, listing an example site with index, nav and footer pages](./img/aem-sites.png)

</Figure>

<Figure caption="The technical account ID on the Authentication tab. Illustration.">

![Illustration of the Authentication tab, with an example technical account ID](./img/aem-config.png)

</Figure>

## Verification

Each check has a status and evidence. If a page cannot be opened, use **No access** and see [Prepare the audit](./prepare-the-audit.md#troubleshooting).

## Next step

[Audit the code platform](./code-platform.md)
