---
title: Performance
sidebar_position: 7
description: Performance rules, measurement and diagnosis.
tags: [Performance, Core Web Vitals, Images]
---

A new EDS site scores close to 100 in Google's Lighthouse. This score is the project baseline and must be maintained.

## Loading phases

| Phase | Resources | Requirement |
|---|---|---|
| Eager | The first section | Minimise its size |
| Lazy | The other sections, header, footer and fonts | Load block files on demand |
| Delayed | Analytics, chat and other third-party code | Load in this phase only |

See [Page loading sequence](../../a-overview/eds-overview/page-loading.md) for the details.

## Rules

- Put the main heading and image in the first section, so that they appear quickly.
- Do not load data, large scripts or third-party code before the first section is visible.
- Load everything below the first screen lazily. EDS does this for images in the content.
- Give images and embeds a fixed size or ratio, to prevent layout shift.
- Avoid large libraries where native JavaScript is sufficient.
- For a video or map, show a picture first, and load the embed when the visitor selects it.

## Measure every change

1. Push your branch.
2. Open [PageSpeed Insights](https://pagespeed.web.dev/) and enter the address of a page on your branch.
3. Review the **Mobile** result first, because it is the more demanding test.
4. Do the same for `main`, and compare.
5. Run each test two or three times, because scores vary between runs.

If your preview site is protected, PageSpeed Insights cannot open it. Use **Lighthouse** in Chrome instead: press `F12`, then choose the **Lighthouse** tab.

## Diagnose a lower score

| Low result | Usual cause | What to do |
|---|---|---|
| LCP: main content is slow | A large first image, or too much in the first section | Move things out of the first section |
| CLS: the page jumps | Images, embeds or fonts without a set size | Set a size or ratio. Check the fallback font. |
| Total Blocking Time | Heavy JavaScript | Remove a library, or load it later |
| Everything | Third-party code loading early | Move it to the delayed phase |

Adobe's guide, [Keeping it 100](https://www.aem.live/developer/keeping-it-100), provides further detail.

## Next step

[Review and merge](../release/review-and-merge.md)
