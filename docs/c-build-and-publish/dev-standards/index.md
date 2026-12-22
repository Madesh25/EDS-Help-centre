---
title: 9. Dev standards
sidebar_position: 1
description: How to build blocks that are correct, accessible, consistent and fast.
sidebar_custom_props:
  summary: Blocks, speed
tags: [Blocks, Performance]
---

import DocCardList from '@theme/DocCardList';

EDS uses plain JavaScript and CSS, with no framework and no build step. These standards keep the code simple enough for anyone to pick up, and keep the site fast.

**New to blocks?** Do [Step 4 of the beginner's guide](../../start-here/step-4-build-a-block.md) first. This section goes further.

## The rules that matter most

1. Agree the content model before you write code.
2. Read the HTML that EDS sends before you change it.
3. Expect authors to leave things out.
4. Start every CSS selector with the block's name.
5. Load only what the first screen needs, and leave the rest until later.
6. Never edit `scripts/aem.js`.
7. Never commit a secret. Files in the repository can be public.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] `npm run lint` passes.
- [ ] The block works with full, partial and empty content.
- [ ] It works with a keyboard and at every breakpoint.
- [ ] The page still scores close to 100 for mobile in PageSpeed Insights.
