---
title: Plan and design
sidebar_position: 1
description: Decide the pages, blocks, designs and tracking before anyone writes code.
tags: [Planning, Blocks, Tracking plan, Redirects]
---

## Steps

1. **List the page types** the site needs, such as home, product, article and listing.
2. **List the blocks** each page type uses. Reuse blocks from the [AEM Block Collection](https://www.aem.live/developer/block-collection) where you can.

   | Page type | Default content | Blocks |
   |---|---|---|
   | Home | Heading, introduction | Hero, Cards |
   | Article | Heading, text, images | Hero, Related articles |
   | Listing | Heading | Filter, Cards |

3. **Write stories** with clear acceptance criteria. For example: "An author can add up to six cards without a developer's help."
4. **Design each page** at every breakpoint, such as mobile, tablet and desktop. Include hover, focus, empty and error states.
5. **Define design tokens**: colours, type sizes, spacing, corner radius and breakpoints.
6. **Write a tracking plan**: which interactions you will measure, and which values each one sends.
7. **Plan redirects** if you are replacing an existing site. List its addresses and decide where each one will go.

<Figure caption="The AEM Block Collection lists ready-made blocks to reuse.">

![The AEM Block Collection page on aem.live, showing available blocks](./img/block-collection.png)

</Figure>

## A tracking plan can be simple

| Interaction | Event | Values to send |
|---|---|---|
| A page opens | `page_load` | Page name, type, category, address, language |
| "Apply now" is selected | `click` | Link text, destination, component name and title |

## You are done when

- [ ] The page types and block list are agreed.
- [ ] Designs are approved for all breakpoints.
- [ ] The tracking plan and redirect list are ready.
