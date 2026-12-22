---
title: Key terms
sidebar_position: 1
description: Plain explanations of the words used in this help centre.
tags: [Glossary]
---

## Pages and content

| Term | Meaning |
|---|---|
| **Block** | A reusable component, such as a hero, cards or accordion. It lives in `blocks/<name>/` with its own JavaScript and CSS. |
| **Block variant** | A different style of the same block, such as **Cards (dark)**. |
| **Default content** | Headings, paragraphs, lists, images and links that are not inside a block. |
| **Section** | A horizontal part of a page that holds default content, blocks or both. |
| **Fragment** | Content written once and reused on many pages, such as navigation, footer and promotions. |
| **Metadata** | Information about a page, such as its title, description and sharing image. It goes into the page's HTML head. |
| **Placeholders** | A sheet of short, reusable labels, such as button text. |
| **Query index** | A list of pages and their details, in JSON. Blocks use it to build listings and search. |

## Authoring and publishing

| Term | Meaning |
|---|---|
| **Document-based authoring** | Writing pages in Document Authoring (da.live), Google Docs, Word or SharePoint. Tables in the document become blocks. |
| **Document Authoring** | Adobe's browser-based editor, at da.live. |
| **Universal Editor** | A visual editor for pages kept in AEM Sites as a Cloud Service. Projects that use it are often called **xwalk** projects. |
| **Content source** | The place EDS reads pages from: a document folder or an AEM author environment. |
| **Sidekick** | A browser extension that authors use to preview, publish and unpublish pages. |
| **Sheet** | A spreadsheet that EDS turns into data, such as the list of redirects. |
| **Snapshot** | A frozen set of pages that can be reviewed and published together. |
| **Preview** | The site on `.aem.page`. It shows previewed content, for checking. |
| **Live** | The site on `.aem.live`. It shows published content, and your CDN reads from it. |

## Code and delivery

| Term | Meaning |
|---|---|
| **EDS** | Edge Delivery Services: Adobe's service that turns authored content into fast HTML and serves it from a CDN. |
| **AEM** | Adobe Experience Manager, Adobe's content management product. |
| **AEM CLI** | The command-line tool that runs your site locally, with `aem up`. |
| **AEM Code Sync** | A GitHub app that sends code from every branch to EDS on each push. |
| **Boilerplate** | Adobe's starter repository for a new project. |
| **Decorate** | To turn the simple HTML that EDS sends into the finished markup. Each block has a `decorate` function. |
| **CDN** | Content delivery network: servers around the world that keep copies of your pages close to visitors. |
| **PoP** | Point of presence: one of a CDN's locations. |
| **TTL** | Time to live: how long a stored copy stays fresh. |
| **WAF** | Web application firewall: rules that block harmful requests. |
| **Worker** | A small program that Cloudflare runs for each request. |
| **Site token** | A secret that lets your CDN read a protected EDS site. |
| **Origin** | The server a CDN fetches pages from. For EDS, this is the live site. |
| **Push invalidation** | Clearing your CDN's old copy as soon as a page is published. |
| **Configuration service** | Where Adobe keeps your site's settings. You change them with the tools at tools.aem.live. |
| **Linting** | An automatic check for mistakes and untidy code. |
| **Pull request** | A request to add your branch's changes to `main`, reviewed by someone else first. |

## Design, speed and measurement

| Term | Meaning |
|---|---|
| **Design tokens** | Named design values, such as colours, type sizes and spacing, shared between design tools and CSS. |
| **Core Web Vitals** | Google's three measures of page experience: LCP, CLS and INP. |
| **LCP** | Largest Contentful Paint: how long the main content takes to appear. |
| **CLS** | Cumulative Layout Shift: how much the page jumps around while loading. |
| **INP** | Interaction to Next Paint: how quickly the page responds to a click or tap. |
| **Operational Telemetry** | Built-in, privacy-friendly measurement of real visits. Also called RUM, or real-user monitoring. |
| **Data layer** | A JavaScript list, such as `window.dataLayer`, that holds analytics events. |
| **WCAG** | Web Content Accessibility Guidelines. This SOP aims for version 2.1, level AA. |
