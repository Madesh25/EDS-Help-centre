---
title: Performance
sidebar_position: 3
description: Keep every page fast, and find out what made a page slow.
tags: [Performance, Core Web Vitals, Images]
---

A new EDS site scores close to 100 in Google's Lighthouse. The aim is to keep it there, because it is much easier to stay fast than to become fast again.

## Know the three phases

| Phase | What loads | Your job |
|---|---|---|
| Eager | The first section | Keep it as small as you can |
| Lazy | The other sections, header, footer and fonts | Let each block load its own files |
| Delayed | Analytics, chat and other third-party code | Put it here, and nowhere earlier |

See [How a page loads](../../a-foundation/solution-overview/page-loading.md) for the details.

## Rules

- Put the main heading and image in the first section, so that they appear quickly.
- Don't load data, large scripts or third-party code before the first section is visible.
- Load everything below the first screen lazily. EDS does this for images in the content.
- Give images and embeds a fixed size or ratio, so that the page doesn't jump.
- Avoid large libraries. Often a few lines of JavaScript do the same job.
- For a video or map, show a picture first, and load the real thing when the visitor selects it.

## Measure every change

1. Push your branch.
2. Open [PageSpeed Insights](https://pagespeed.web.dev/) and enter the address of a page on your branch.
3. Look at the **Mobile** result first. It is the harder test.
4. Do the same for `main`, and compare.
5. Run each test two or three times, because the score changes a little.

If your preview site is protected, PageSpeed Insights can't open it. Use **Lighthouse** in Chrome instead: press `F12`, then choose the **Lighthouse** tab.

## If the score drops

| Low result | Usual cause | What to do |
|---|---|---|
| LCP: main content is slow | A large first image, or too much in the first section | Move things out of the first section |
| CLS: the page jumps | Images, embeds or fonts without a set size | Set a size or ratio. Check the fallback font. |
| Total Blocking Time | Heavy JavaScript | Remove a library, or load it later |
| Everything | Third-party code loading early | Move it to the delayed phase |

Adobe's guide, [Keeping it 100](https://www.aem.live/developer/keeping-it-100), explains more.

## Next step

[Styling and fonts](./styling-and-fonts.md)
