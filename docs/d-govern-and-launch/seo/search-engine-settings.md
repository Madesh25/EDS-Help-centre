---
title: Search engine settings
sidebar_position: 2
description: Set up robots.txt and the sitemap, and tell search engines about the site.
tags: [SEO, Sitemap, Redirects]
---

## Which addresses can be found

Only your production domain should appear in search results. EDS already tells search engines to stay away from `.aem.page` and `.aem.live`.

## Set up robots.txt

`robots.txt` tells search engines which parts of the site they may visit.

1. Open the robots.txt editor at [tools.aem.live](https://tools.aem.live/). Older projects may keep a `robots.txt` file in the repository instead.
2. Enter your rules. This allows everything and gives the sitemap's address:

   ```text title="robots.txt"
   User-agent: *
   Allow: /

   Sitemap: https://www.example.com/sitemap.xml
   ```

3. Save it, then open `https://www.example.com/robots.txt`.

Your rules appear **only on the production domain**. The `.aem.page` and `.aem.live` addresses always block search engines, whatever you enter.

`robots.txt` doesn't hide private content, because anyone can read it.

## Tell search engines about the site

Do this on launch day:

1. Add your domain to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), and prove that you own it.
2. Submit `https://www.example.com/sitemap.xml`.
3. Ask Google to inspect your home page. It should say the page can be indexed.

To set up the sitemap itself, see [Query index and sitemap](../../b-platform-setup/eds-configuration/query-index-and-sitemap.md).

## Moving from an old site

1. List every address on the old site. Use its sitemap, analytics and Search Console.
2. Choose a new page for each one, starting with the most visited.
3. Add them to the [redirects sheet](../../b-platform-setup/eds-configuration/redirects-and-placeholders.md).
4. Test the 50 most visited addresses before launch, and again afterwards.

Expect some movement in search rankings for a few weeks.

## If something is wrong

| What you see | What to do |
|---|---|
| Google doesn't list the site | Check `robots.txt` on the production domain, then inspect a page in Search Console. |
| Every page says `noindex` on production | Your CDN isn't identifying itself to EDS. Check the headers in [Prepare the CDN](../go-live/prepare-the-cdn.md). |
| `.aem.live` pages appear in results | Check that links and canonical addresses use your own domain. |
| Visits drop after a launch | Look for "not found" errors in Search Console, and add the missing redirects. |
