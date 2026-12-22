---
title: How a page loads
sidebar_position: 2
description: The eager, lazy and delayed phases that keep pages fast.
tags: [Performance, Core Web Vitals]
---

EDS pages load in three phases. The first screen appears quickly because everything else waits its turn.

<Figure caption="The eager, lazy and delayed loading phases.">

![Eager loads the first section and its main image, lazy loads the remaining sections, header and footer, and delayed loads tag managers, analytics and chat about three seconds later](./img/page-loading.png)

</Figure>

## Step by step

1. EDS returns the page as plain semantic HTML: sections, default content and block markup.
2. `head.html` loads `scripts/aem.js`, `scripts/scripts.js` and `styles/styles.css`.
3. **Eager:** only what the first section needs is loaded. This decides the Largest Contentful Paint (LCP), the time until the main content appears.
4. **Lazy:** the remaining sections and blocks, the header, the footer and `styles/lazy-styles.css` load.
5. **Delayed:** scripts that must not slow the page load last, such as tag managers and chat widgets.

In the eager and lazy phases, each block's JavaScript receives its HTML and turns it into the finished markup.

:::note[Which file holds the delayed scripts?]
It depends on your boilerplate: `delayed.js` or `consented.js`. See [Late-loading scripts](../../b-platform-setup/code-repository/repository-layout.md#late-loading-scripts).
:::

## Where should my code go?

| What you are adding | Phase |
|---|---|
| Styles for the first section | Eager |
| A block further down the page | Lazy. EDS does this for you. |
| Analytics, tag manager, chat or adverts | Delayed |
