---
title: Analytics and tracking
sidebar_position: 2
description: Data layer implementation, consent and validation of tracking events.
tags: [Analytics, Data layer, Tracking plan, Consent]
---

## Architecture

The page writes each event to a list called the **data layer**. A tag manager reads the list and sends the events to your analytics tool. The site code is independent of the analytics tool.

<Figure caption="From a visitor's click to an analytics report.">

![A visitor clicks. One listener on the document builds an event from the page and adds it to the data layer. The tag manager, loaded late and after consent, sends it to analytics.](./img/click-tracking.png)

</Figure>

## Prerequisites

- The tracking plan is agreed. See [Plan and design](../../a-overview/project-planning/plan-and-design.md).
- A consent tool is connected. See [Consent](../../g-cdn-and-go-live/security/headers-and-privacy.md#consent).

## Steps

1. Create a file that builds the events. This example records page views and clicks:

   ```js title="scripts/tracking.js"
   window.dataLayer = window.dataLayer || [];

   /**
    * Describes the link or button that was clicked.
    * @param {MouseEvent} event The click
    */
   function trackClick(event) {
     const target = event.target.closest('a, button');
     if (!target) return;

     const block = target.closest('.block');
     const area = target.closest('li') || block;
     const heading = area ? area.querySelector('h1, h2, h3, h4') : null;

     window.dataLayer.push({
       event: 'click',
       click: {
         name: target.dataset.analyticsName || target.textContent.trim(),
         type: target.matches('a') ? 'link' : 'button',
         destination_url: target.href ? target.href.split(/[?#]/)[0] : '',
       },
       component: {
         name: block ? block.dataset.blockName : 'default content',
         title: heading ? heading.textContent.trim() : '',
       },
     });
   }

   window.dataLayer.push({
     event: 'page_load',
     page: {
       name: document.title,
       url: window.location.origin + window.location.pathname,
       language: document.documentElement.lang,
     },
   });

   document.addEventListener('click', trackClick);
   ```

2. Load it **only after consent**. In the document-based boilerplate, add this line to `scripts/consented.js`:

   ```js title="scripts/consented.js"
   import './tracking.js';
   ```

   In the Universal Editor boilerplate, `scripts/delayed.js` does not check for consent. Add that check first, then load the file from there.

3. Load your tag manager in the same place, after `tracking.js`. Follow its supplier's steps.
4. In the tag manager, send the `page_load` and `click` events to your analytics tool.

## Event structure

```js
{
  event: 'click',
  click: {
    name: 'Apply now',
    type: 'link',
    destination_url: 'https://www.example.com/apply',
  },
  component: { name: 'cards', title: 'Savings account' },
}
```

## Guidelines

- Use one click listener for the whole page, as above, instead of one for each element.
- Take names from the visible text, so that they stay right when the content changes.
- To set a different name, add `data-analytics-name` to the element.
- Do not send personal information. The example removes everything after `?` from addresses, because it can hold private details.
- Keep a test page for each tracked block, and test them all again after every tracking change.

## Verification

1. Open a page. With the document-based boilerplate, add `?consent=accept` to the address to test as if the visitor had agreed. This works only until you replace the sample consent check.
2. Press `F12` and open the **Console** tab.
3. Click a link while you hold `Ctrl`, or `Cmd` on a Mac, so that it opens in a new tab.
4. Go back to the first tab and type:

   ```js
   dataLayer.at(-1)
   ```

   You should see the click, with the right name and component.

5. Open the page without consent. `dataLayer` should not exist.
6. Check that the events reach your analytics tool, using its live or debug view.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| `dataLayer is not defined` after consent | The file did not load. Check the import and the **Network** tab. |
| The title is empty | The block has no heading near the link. Add one, or set `data-analytics-name`. |
| Events are counted twice | The tag manager is also tracking clicks by itself. Turn one of them off. |
| Events are in the data layer but not in analytics | Check the tag manager's rules, and that its changes are published. |
| A tag is blocked in the console | The content security policy stopped it. Ask the supplier for a compatible version. |
