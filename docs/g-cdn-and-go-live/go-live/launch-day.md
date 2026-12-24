---
title: Launch plan
sidebar_position: 2
description: Preparation, go or no-go decision, cutover, rollback and early-life support.
tags: [Go-live, CDN, Rollback, Monitoring]
---

## Two weeks before

- [ ] Agree the date, time and contact people. Avoid Fridays, holidays and busy periods.
- [ ] Tell Adobe, your network team and customer support.
- [ ] Agree when authors stop changing the old site.
- [ ] Write down the current DNS records. They are required for rollback.
- [ ] Ask the network team to shorten the DNS caching time (TTL), for example to 5 minutes. Do this at least two days before the launch.

## The day before

- [ ] Publish every page, fragment and sheet, including `nav`, `footer`, `metadata` and `redirects`.
- [ ] Open the main pages on `.aem.live`, not just on preview.
- [ ] Test the most visited old addresses.
- [ ] Stop merging code that is not part of the launch.

## Go or no-go decision

Hold the decision meeting shortly before the cutover. The product owner decides, based on input from the roles below. Record the decision.

| Criterion | Owner |
|---|---|
| Are the quality checks signed off, with no critical or high problems? | Tester |
| Is all the content published and approved? | Content lead |
| Has the CDN passed its tests on the stage domain? | Network team |
| Do tracking and consent work? | Analyst |
| Has security approved the launch? | Security team |
| Is the rollback procedure tested and assigned? | Release manager |
| Are the right people available today and tomorrow? | Release manager |

If any criterion is not met, postpone the launch.

## Cutover

1. Change the DNS records so that your domain points to the CDN. If the domain already uses this CDN, change the origin instead.
2. Wait for the change to spread. Some visitors may see the old site for a while.
3. Check the site from a phone on a mobile network, because the office network may cache the previous DNS records.

## Post-cutover validation

On the production domain:

- [ ] The home page and one page of each type open over `https`.
- [ ] `example.com` leads to `www.example.com`.
- [ ] The main journeys and every form work from start to finish.
- [ ] Analytics receives data, after consent.
- [ ] `/robots.txt` allows search engines, and `/sitemap.xml` uses the right domain.
- [ ] Publishing a small change works.
- [ ] The page source does not contain `noindex`.

Then submit the sitemap. See [Submit the site to search engines](../../f-content/seo/search-engine-settings.md#submit-the-site-to-search-engines).

## Rollback

Agree the rollback criteria before the launch. For example: the home page does not open, a main form fails, or personal information is exposed, and it cannot be fixed within 30 minutes.

1. The release manager decides, and tells everyone.
2. The network team restores the DNS records or origin you wrote down.
3. Check that the old site works.
4. Find the cause, then plan a new date.

Keep the old site running for at least two weeks.

## Early-life support

| Period | Activity |
|---|---|
| First day | Watch errors and forms every hour |
| First week | Check "not found" pages each day, and add missing redirects |
| Second week | Compare visits, speed and search results with the old site |
| End | Hold a short review, return the DNS caching time to normal, and hand over to [operational support](../../h-operations/incidents/index.md) |
