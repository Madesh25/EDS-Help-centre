---
title: Audit the website and content
sidebar_position: 5
description: Functional, performance, accessibility, content and SEO checks on the live site.
tags: [Audit, SEO, Accessibility, Performance]
---

**Outcome:** the condition of the public website is recorded.

Check at least one page of every type on the production domain. For a full test before launch, use [Quality checks](../../g-cdn-and-go-live/go-live/quality-checks.md).

## Function and performance

| Check | Method | Completion criteria | If incomplete |
|---|---|---|---|
| Publishing | Edit, preview and publish a test page, then unpublish it | Each action has the expected result | [Preview and publish](../../f-content/publishing/preview-and-publish.md#troubleshooting) |
| Pages | Open the home page, each page type and an unknown address | There are no console errors, and the unknown address shows the project's error page | [Troubleshooting](../incidents/troubleshooting.md) |
| Forms | Submit each form with test data | The data arrives in the correct system | [API integration](../../a-overview/eds-overview/reference-architecture/api-integration.md) |
| Mobile and keyboard | Use a phone, then the keyboard only | All functions work, with a visible focus indicator | [HTML and accessibility](../../e-development/block-development/coding-standards.md#html-and-accessibility) |
| Performance | Test in [PageSpeed Insights](https://pagespeed.web.dev/) | The mobile score is close to 100 | [Diagnose a lower score](../../e-development/block-development/performance.md#diagnose-a-lower-score) |

## Content and SEO

| Check | Location | Completion criteria | If incomplete |
|---|---|---|---|
| Titles and descriptions | Page source, `Ctrl + U` | Each page has its own | [Page-level SEO](../../f-content/seo/page-checks.md) |
| Headings and images | The page | One `h1`, headings in order, and alt text on images | [Page-level SEO](../../f-content/seo/page-checks.md) |
| Sample content | The live site and `/query-index.json` | No placeholder text, test pages or drafts are public | [Unpublish or delete a page](../../f-content/publishing/unpublish-a-page.md) |
| Canonical URL | Page source | It uses the production domain, and opens directly | [Duplicate content](../../f-content/seo/page-checks.md#duplicate-content) |
| `robots.txt` | `/robots.txt` on the production domain | It allows search engines, and lists the sitemap | [Set up robots.txt](../../f-content/seo/search-engine-settings.md#set-up-robotstxt) |
| Old URLs | The redirect list, most visited first | Each one leads to the correct page | [Redirects](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md#redirects) |
| Search Console | Google Search Console | The domain is verified, and the sitemap is submitted | [Submit the site](../../f-content/seo/search-engine-settings.md#submit-the-site-to-search-engines) |

<Figure caption="The title, description and canonical URL in the page source. Illustration.">

![Illustration of page source with the title, description and canonical address marked](./img/source.png)

</Figure>

<Figure caption="The robots.txt file on the production domain. Illustration.">

![Illustration of robots.txt with Allow and the sitemap address marked](./img/robots.png)

</Figure>

## Verification

Each page type has a recorded result. If the test page is still public, unpublish it before continuing.

## Next step

[Audit code and security](./code-and-security.md)
