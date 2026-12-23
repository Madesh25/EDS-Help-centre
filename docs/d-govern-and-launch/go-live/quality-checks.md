---
title: Quality checks
sidebar_position: 1
description: Test scope and exit criteria for a launch or major release.
tags: [Quality assurance, Go-live, Accessibility]
---

Test on the preview site, with production content. Test at least one page of every type.

<Figure caption="Check every page on a phone-sized screen as well as on a computer.">

![The Boilerplate sample site on a phone, with a menu button, a large picture with a heading over it, and text below](./img/phone-check.png)

</Figure>

## Checklist

**Layout and function**

- [ ] The layout matches the designs at every breakpoint, and in between.
- [ ] Links, buttons, menus and links to headings work.
- [ ] Forms can be sent, and show clear messages for invalid input.
- [ ] Pages still work when optional content is missing.

**Accessibility (WCAG 2.1, level AA)**

- [ ] Everything works with the keyboard, with a visible focus indicator.
- [ ] A screen reader reads headings, buttons and images correctly.
- [ ] Colour contrast is high enough, and headings are in order.

**Speed**

- [ ] PageSpeed Insights is close to 100 for mobile on each page type.
- [ ] There are no errors in the console.

**Browsers and devices**

- [ ] The latest Chrome, Safari, Firefox and Edge.
- [ ] Physical iOS and Android devices.

**Tracking, search and authoring**

- [ ] Every tracked interaction sends the agreed values, and nothing is sent before consent.
- [ ] Pages have their own title and description, one `h1` and a correct canonical address.
- [ ] The sitemap lists the right pages, and redirects work.
- [ ] An author can create and change a page without a developer's help.

## Record defects

Record each defect with the [defect template](../../e-support-and-improve/incidents/handle-an-incident.md#report-a-defect). Agree with the product owner which ones must be fixed before launch.

## Completion criteria

- [ ] Every item has been checked by a named person.
- [ ] No critical or high problems are open.
- [ ] The product owner has accepted the remaining ones in writing.

## Next step

[CDN configuration](./cdn/index.md)
