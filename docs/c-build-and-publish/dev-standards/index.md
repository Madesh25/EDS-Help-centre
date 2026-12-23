---
title: 9. Dev standards
sidebar_position: 1
description: Standards for block development, coding, performance and styling.
sidebar_custom_props:
  summary: Blocks, speed
tags: [Blocks, Performance]
---

import DocCardList from '@theme/DocCardList';

EDS uses plain JavaScript and CSS, with no framework and no build step. These standards ensure maintainability and performance.

For an introductory example, see [Block development](../../getting-started/block-development.md).

## Core principles

1. Agree the content model before development.
2. Inspect the delivered HTML before writing decoration code.
3. Handle missing content.
4. Start every CSS selector with the block's name.
5. Load only the resources required for the first screen, and defer the rest.
6. Never edit `scripts/aem.js`.
7. Never commit a secret. Files in the repository can be public.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] `npm run lint` passes.
- [ ] The block works with full, partial and empty content.
- [ ] It works with a keyboard and at every breakpoint.
- [ ] The page still scores close to 100 for mobile in PageSpeed Insights.
