---
title: Styling and fonts
sidebar_position: 4
description: Use design tokens, build for small screens first, and load fonts without a jump.
tags: [Design tokens, Fonts, Performance]
---

## Design tokens

A **design token** is a named design value, such as the main text colour. In EDS, tokens are CSS custom properties in `styles/styles.css`:

```css title="styles/styles.css"
:root {
  --text-color: #131313;
  --space-m: 24px;
  --body-font-size-m: 22px;
}

@media (width >= 900px) {
  :root {
    --space-m: 32px;
    --body-font-size-m: 18px;
  }
}
```

- Use a token whenever one exists. If a design needs a new value, agree it with the designer first.
- Let tokens change at a breakpoint, as above. Many blocks then need no media query of their own.
- If the tokens come from a design tool, create the CSS with a script. Don't copy values by hand.

The boilerplate already has tokens for colours, fonts and text sizes. Add your own for spacing.

## Small screens first

Write the styles for a phone, then add what changes on larger screens:

```css title="blocks/cards/cards.css"
.cards ul {
  display: grid;
  gap: var(--space-m);
}

@media (width >= 600px) {
  .cards ul {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (width >= 900px) {
  .cards ul {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

Agree a short list of breakpoints with the designer. The boilerplate uses `900px`. If JavaScript needs a breakpoint, keep the values in one shared file.

## Fonts

1. Put the font files in `fonts/`, in `woff2` format. Check that your licence allows it.
2. Declare them in `styles/fonts.css`, with `font-display: swap`. EDS loads this file after the main content on phones.
3. Set the font names in the tokens `--body-font-family` and `--heading-font-family`.
4. Set up a **fallback font**. This is a standard font, stretched to match yours, so that text doesn't move when the real font arrives:

   ```css title="styles/styles.css"
   @font-face {
     font-family: roboto-fallback;
     size-adjust: 99.529%;
     src: local('Arial');
   }
   ```

   Change `size-adjust` until the text takes up the same space in both fonts.

Use as few font files as you can. Two families with two weights each are enough for most sites.

## Check it worked

- [ ] The page looks right at 360, 768, 1024 and 1440 pixels wide, and at sizes in between.
- [ ] Text doesn't jump when the fonts load. In Chrome's **Network** tab, choose **Slow 4G** and refresh.
- [ ] New CSS uses tokens instead of fixed colours and sizes.
