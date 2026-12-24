---
title: Adobe-managed CDN
sidebar_position: 2
description: Domain, certificate, origin and rule configuration in Cloud Manager.
tags: [CDN, Go-live]
---

**Outcome:** your domain, certificate and EDS site are connected in Cloud Manager, and tested before launch.

<Figure caption="The seven steps. Changing the DNS always comes last.">

![Add and prove the domain, add the certificate, map the domain to the site, set up push invalidation, add optional rules in cdn.yaml, test, then point the DNS to the CDN](./img/adobe-managed-steps.svg)

</Figure>

## Prerequisites

- [ ] Your EDS site is listed in [Cloud Manager](https://my.cloudmanager.adobe.com/), under **Edge Delivery Sites**.
- [ ] You have the **Business Owner** or **Deployment Manager** role. Adding a pipeline in step 5 needs **Deployment Manager**.
- [ ] Someone who can change your domain's DNS records is available.
- [ ] You have chosen a certificate type:

| | Adobe-managed (DV) | Customer-managed (OV or EV) |
|---|---|---|
| **Proves** | You control the domain | The legal identity of the organisation as well |
| **Cost and renewal** | Free, renewed by Adobe | Purchased, installed and renewed by the customer |
| **Every subdomain at once** (`*.example.com`) | No | Yes |
| **Recommended when** | No specific certificate policy applies | Required by security policy |

## 1. Add your domain

1. In Cloud Manager, select your program.
2. In the side menu, under **Services**, select **Domain Settings**, then **Add Domain**.
3. Enter the name without `https://`, and select **Create**.

   <Figure caption="Enter only the domain name.">

   ![The Add domain window, with one box called Domain Name and the buttons Cancel and Create](./img/add-domain.png)

   </Figure>

4. Next to the domain, select **… > Verify**, and choose the certificate type.
5. For an Adobe-managed certificate, Cloud Manager shows a DNS record. Ask your DNS team to add it, then select **Verify**.

   :::warning[Domains already in use]
   Check with your DNS team exactly what the record does before they add it. Changing the main record of a domain that visitors already use redirects them to the new site immediately.
   :::

6. Repeat for each name. `example.com` and `www.example.com` are two separate domains.

**Expected result:** a green tick and **Verified**. Allow up to several hours. With a customer-managed certificate, the domain is verified after step 2.

Keep the DNS record afterwards. Adobe needs it to renew the certificate.

## 2. Add the certificate

1. Under **Services**, select **SSL Certificates**, then **Add SSL Certificate**.
2. Choose the type:
   - **Adobe managed (DV):** enter a name, and select your verified domains.
   - **Customer managed (OV/EV):** paste the certificate, private key and certificate chain. Do not include the certificate itself in the chain.

   <Figure caption="An Adobe-managed certificate needs only a name and your verified domains.">

   ![The Add SSL certificate window with Adobe managed DV selected, and boxes for the certificate name and domains](./img/add-certificate.png)

   </Figure>

3. Select **Save**.

**Expected result:** the certificate in the list as **Valid**. Allow a few days in your plan, in case there is a problem.

The private key is a secret. Never send it by email or chat, or save it in the repository.

## 3. Connect the domain to the site

1. Under **Services**, select **Domain Mappings**, then **Add**.
2. Choose **Adobe managed CDN**.
3. For **Origin**, choose **Sites** and select your EDS site. Then select the domain and the certificate.
4. Select **Save**.

**Expected result:** the status **Deployed**.

## 4. Turn on push invalidation

This makes published changes appear quickly. Add your production domain to the site configuration, with the type `managed`.

You need to be an administrator of the site, and to have an admin token. See [Adobe's guide to the configuration service](https://www.aem.live/docs/config-service-setup). On Windows, run this in Git Bash.

```bash
curl -X POST "https://admin.hlx.page/config/<org>/sites/<site>/cdn.json" \
  -H "content-type: application/json" \
  -H "x-auth-token: <admin-token>" \
  --data '{ "prod": { "host": "www.example.com", "type": "managed" } }'
```

This replaces the CDN settings that are there now, so [save a copy first](../../d-eds-configuration/site-configuration/site-settings.md#maintain-a-configuration-record).

Older projects keep these settings in a configuration sheet instead, as `cdn.prod.host` and `cdn.prod.type`.

## 5. Add rules (optional)

Rules for redirects, security and headers are optional and can be added at any time.

1. In your repository, create a folder called `config`, with a file called `cdn.yaml`. This example sends `example.com` to `www.example.com`, blocks draft pages and adds a security header:

   ```yaml title="config/cdn.yaml"
   kind: "CDN"
   version: "1"
   data:
     trafficFilters:
       rules:
         - name: block-drafts
           when: { reqProperty: path, like: "/drafts/*" }
           action:
             type: block
     redirects:
       rules:
         - name: redirect-to-www
           when: { reqProperty: domain, equals: "example.com" }
           action:
             type: redirect
             status: 301
             location:
               reqProperty: url
               transform:
                 - op: replace
                   match: '^/(.*)$'
                   replacement: 'https://www.example.com/\1'
     responseTransformations:
       rules:
         - name: add-security-header
           when: "*"
           actions:
             - type: set
               respHeader: x-content-type-options
               value: nosniff
   ```

   | Part | What it does |
   |---|---|
   | `trafficFilters` | Blocks or limits requests |
   | `requestTransformations` | Changes a request before it reaches the site |
   | `responseTransformations` | Changes what the visitor receives |
   | `redirects` | Sends visitors to another address |
   | `originSelectors` | Sends some paths to another origin, such as AEM Publish |

   The file can be up to 100 KB. Keep ordinary page redirects in the [redirects sheet](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md), where authors can change them.

2. Merge it to `main` through a pull request.
3. In Cloud Manager, open **Pipelines** and select **Add Pipeline > Add Edge Delivery Pipeline**.
4. Enter a name, and choose **Manual** to prevent unintended deployment.
5. Select your repository, the `main` branch and the code location. `/` means the whole repository.
6. Save it, then run it.

   <Figure caption="All three parts of the pipeline have passed.">

   ![Validation has passed, Artifact Preparation has succeeded and Deploy to Edge Delivery has completed](./img/pipeline-result.png)

   </Figure>

:::danger[Rules are deployed directly to production]
EDS has no test stage for `cdn.yaml`. The rules apply to every domain connected to your EDS sites. To try a rule on one domain first, add a condition with `reqProperty: domain`.
:::

If **Add Edge Delivery Pipeline** is greyed out, you need at least one EDS site with a mapped domain. Adobe has offered this feature gradually, so ask Adobe if you cannot see it.

## 6. Test before the DNS change

The CDN can be tested while the existing site remains live:

```bash
curl -svo /dev/null https://www.example.com --resolve www.example.com:443:151.101.3.10
```

This sends one request to Adobe's CDN, whatever your DNS says. The address is from [Adobe's guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/domain-mappings/add-domain-mapping), so check there that it is still current.

**Expected result:** `HTTP/2 200`, or a redirect you expect, and no certificate error. Then complete [CDN validation](./test-the-cdn.md).

## 7. Point the DNS to the CDN

Perform this step as part of [Launch plan](../go-live/launch-day.md).

| Your address | Record |
|---|---|
| `www.example.com` | `CNAME` to `cdn.adobeaemcloud.com` |
| `example.com` | `A` records to the addresses in [Adobe's guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/custom-domain-names/add-custom-domain-name) |

Always finish step 3 first. If DNS points to a CDN that does not know your domain, visitors see an error.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| The domain is not verified | Compare the DNS record with Cloud Manager, exactly. Allow time for propagation, then select **Verify** again. |
| No domains to choose for the certificate | The domain must be verified first. Return to step 1. |
| "Too many certificates" | The free certificate supplier limits repeat requests. Wait seven days, and do not delete and add it again. |
| The pipeline fails at **Validation** | Check the spaces at the start of each line in `cdn.yaml`. Use spaces, not tabs. |
| A new rule broke the site | Revert the change on `main`, then run the pipeline again. |

## Next step

[CDN validation](./test-the-cdn.md)
