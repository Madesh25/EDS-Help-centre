---
title: Troubleshooting
sidebar_position: 2
description: Common problems, their likely causes and how to fix them.
tags: [Troubleshooting]
---

Find what you see, then try the fixes in order.

## Three quick checks

1. **Refresh without the stored copy:** `Ctrl + F5`, or `Cmd + Shift + R` on a Mac.
2. **Compare the addresses:** preview, live and production. See [Find where it fails](./handle-an-incident.md#3-find-where-it-fails).
3. **Open the console:** press `F12` and look for red messages.

## Pages and publishing

| What you see | Likely cause | What to do |
|---|---|---|
| Page not found (404) | Not previewed or published, or a wrong address | Preview and publish it, then check the address |
| Old content on production | The CDN has an old copy | Publish again, then see [Test the CDN](../../d-govern-and-launch/go-live/cdn/test-the-cdn.md) |
| The header or footer is empty | `nav` or `footer` isn't published | Publish them |
| A redirect doesn't work | The sheet isn't published, or a column name is wrong | See [Redirects](../../b-platform-setup/eds-configuration/redirects-and-placeholders.md) |
| Error 401 or 403 | The site is protected | Sign in, or check the CDN's token |
| A page is missing from a listing | It isn't in the query index | See [Query index](../../b-platform-setup/eds-configuration/query-index-and-sitemap.md) |

## Blocks and design

| What you see | Likely cause | What to do |
|---|---|---|
| A block shows as plain text | Its name doesn't match the folder, or the JavaScript has an error | Check the name, then the console |
| A style isn't applied | The selector is wrong, or another rule wins | Right-click the element, choose **Inspect** and look at its styles |
| Text without any design | AEM Code Sync isn't sending the code | See [Check the connection](../../b-platform-setup/repo-link/check-the-connection.md) |
| A link to a heading doesn't scroll | The ID has changed | Copy the ID from the page |
| It works on your computer, but not on the branch | Capital letters in a file name | Make the names match exactly |

## Universal Editor

| What you see | Likely cause | What to do |
|---|---|---|
| A new field or block is missing | The combined JSON files weren't rebuilt | Run `npm run build:json`, commit and merge |
| You can't select text on the page | The block's code removed the editing markers | See [Keep blocks editable](../../b-platform-setup/aem-author-setup/universal-editor-fields.md#keep-blocks-editable) |
| Publishing fails | AEM's technical account has lost permission | See [Site settings and access](../../b-platform-setup/eds-configuration/site-settings.md) |

## Local development

| What you see | Likely cause | What to do |
|---|---|---|
| `aem` isn't recognised | The AEM CLI isn't installed | See [Step 1](../../start-here/step-1-set-up-your-computer.md) |
| "Could not read package.json" | You are in the wrong folder | Use `cd` to open the repository folder |
| Port 3000 is in use | Another server is running | Run `aem up --port 3001` |

## Tracking

| What you see | Likely cause | What to do |
|---|---|---|
| No events at all | No consent, or the script didn't load | See [Analytics and tracking](../../d-govern-and-launch/monitoring/analytics-and-tracking.md) |
| A value is empty | The block has no heading or name to use | Set `data-analytics-name` |

Still stuck? [Report a problem](./handle-an-incident.md#report-a-problem) with the page address and a screenshot.
