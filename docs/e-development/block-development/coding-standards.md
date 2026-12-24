---
title: Coding standards
sidebar_position: 5
description: Rules for JavaScript, CSS, HTML and accessibility.
tags: [Blocks, Accessibility, Linting]
---

Linting enforces many of these rules. The remainder are verified during code review.

## JavaScript

- Write modern JavaScript modules. Do not add a framework or a build step.
- Include `.js` in every import: `import { x } from '../../scripts/aem.js'`.
- Search inside `block`, not the whole `document`.
- Share code through files in `scripts/`. Do not import one block from another. The `fragment` block is the only exception.
- Never edit `scripts/aem.js`. Adobe replaces it when you upgrade.
- Load a library only in the block that needs it, and only when it is needed.
- Build elements with `createElement` and `textContent`. Do not put text from an address, form or API into `innerHTML`, because it could run as code.

## CSS

- Start every selector with the block's name: `.cards .title`, never `.title`.
- Do not style class names that end in `-container` or `-wrapper` for your own elements. EDS adds those to sections.
- Use design tokens, not fixed colours or sizes.
- Avoid `!important`. Correct the selector instead.

## HTML and accessibility

Aim for WCAG 2.1, level AA.

- Use semantic elements: a `button` for actions, an `a` for links, a list for lists.
- Keep headings in order, and do not skip levels.
- Give every meaningful image alt text. Leave it empty for decoration: `alt=""`.
- Ensure full keyboard operation with a visible focus indicator.
- Label icon-only buttons with `aria-label`.
- Check colour contrast: at least 4.5 to 1 for normal text.
- Respect the visitor's "reduce motion" setting.

## Files

- Everything in the repository can be served publicly unless `.hlxignore` lists it. Never commit secrets.
- Optimise images and icons before you commit them. Content images belong with the content, not in the code.

## Validation

```bash
npm run lint
```

For accessibility, move through the page using only `Tab`, `Shift + Tab`, `Enter` and `Esc`. Then run the **Lighthouse** accessibility check in Chrome. Both checks are required, because automated tools do not detect all issues.

## Next step

[Styling and fonts](./styling-and-fonts.md)
