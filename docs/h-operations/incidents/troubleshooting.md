---
title: Troubleshooting
sidebar_position: 2
description: Common faults, causes and resolutions.
tags: [Troubleshooting]
---

## Initial checks

1. **Bypass the browser cache:** `Ctrl + F5`, or `Cmd + Shift + R` on a Mac.
2. **Compare the addresses:** preview, live and production. See [Isolate the fault](./handle-an-incident.md#3-isolate-the-fault).
3. **Review the browser console:** press `F12` and check for errors.

## Pages and publishing

| Symptom | Likely cause | Resolution |
|---|---|---|
| Page not found (404) | Not previewed or published, or a wrong address | Preview and publish it, then check the address |
| Old content on production | The CDN has an old copy | Publish again, then see [CDN validation](../../g-cdn-and-go-live/cdn/test-the-cdn.md) |
| The header or footer is empty | `nav` or `footer` is not published | Publish them |
| A redirect does not work | The sheet is not published, or a column name is wrong | See [Redirects](../../d-eds-configuration/site-configuration/redirects-and-placeholders.md) |
| Error 401 or 403 | The site is protected | Sign in, or check the CDN's token |
| A page is missing from a listing | It is not in the query index | See [Query index](../../d-eds-configuration/site-configuration/query-index-and-sitemap.md) |

## Blocks and design

| Symptom | Likely cause | Resolution |
|---|---|---|
| A block shows as plain text | Its name does not match the folder, or the JavaScript has an error | Check the name, then the console |
| A style is not applied | The selector is wrong, or another rule wins | Right-click the element, choose **Inspect** and review the applied styles |
| Unstyled text | The code has not synchronised to EDS | See [Verify the connection](../../d-eds-configuration/connect-the-site/check-the-connection.md) |
| A link to a heading does not scroll | The ID has changed | Copy the ID from the page |
| It works locally, but not on the branch | Capital letters in a file name | Make the names match exactly |

## Universal Editor

| Symptom | Likely cause | Resolution |
|---|---|---|
| A new field or block is missing | The combined JSON files were not rebuilt | Run `npm run build:json`, commit and merge |
| You cannot select text on the page | The block's code removed the editing markers | See [Keep blocks editable](../../e-development/block-development/universal-editor-fields.md#keep-blocks-editable) |
| Publishing fails | AEM's technical account has lost permission | See [Site settings and access](../../d-eds-configuration/site-configuration/site-settings.md) |

## Local development

| Symptom | Likely cause | Resolution |
|---|---|---|
| `aem` is not recognised | The AEM CLI is not installed | See [Development environment](../../c-azure-devops-and-github/code-repository/development-environment.md) |
| "Could not read package.json" | The command was run outside the repository | Use `cd` to open the repository folder |
| Port 3000 is in use | Another server is running | Run `aem up --port 3001` |

## Tracking

| Symptom | Likely cause | Resolution |
|---|---|---|
| No events at all | No consent, or the script did not load | See [Analytics and tracking](../monitoring/analytics-and-tracking.md) |
| A value is empty | The block has no heading or name to use | Set `data-analytics-name` |

For unresolved faults, [report a defect](./handle-an-incident.md#report-a-defect) with the page URL and a screenshot.
