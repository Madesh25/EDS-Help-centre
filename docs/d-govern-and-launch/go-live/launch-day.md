---
title: Launch day
sidebar_position: 3
description: Plan the switch, decide whether to go, and support the site afterwards.
tags: [Go-live, CDN, Rollback, Monitoring]
---

## Two weeks before

- [ ] Agree the date, time and contact people. Avoid Fridays, holidays and busy periods.
- [ ] Tell Adobe, your network team and customer support.
- [ ] Agree when authors stop changing the old site.
- [ ] Write down the current DNS records. You need them to go back.
- [ ] Ask the network team to shorten the DNS caching time (TTL), for example to 5 minutes. Do this at least two days before the launch.

## The day before

- [ ] Publish every page, fragment and sheet, including `nav`, `footer`, `metadata` and `redirects`.
- [ ] Open the main pages on `.aem.live`, not just on preview.
- [ ] Test the most visited old addresses.
- [ ] Stop merging code that isn't part of the launch.

## Decide: go or no-go

Meet shortly before the switch. The product owner decides, with advice from everyone below. Record the answer.

| Question | Who answers |
|---|---|
| Are the quality checks signed off, with no critical or high problems? | Tester |
| Is all the content published and approved? | Content lead |
| Has the CDN passed its tests on the stage domain? | Network team |
| Do tracking and consent work? | Analyst |
| Has security approved the launch? | Security team |
| Can we go back, and who does it? | Release manager |
| Are the right people available today and tomorrow? | Release manager |

If any answer is no, move the date. A delay costs less than a failed launch.

## Switch

1. Change the DNS records so that your domain points to the CDN. If the domain already uses this CDN, change the origin instead.
2. Wait for the change to spread. Some visitors may see the old site for a while.
3. Check the site from a phone on a mobile network, because your office network may remember the old address.

## Check straight away

On the production domain:

- [ ] The home page and one page of each type open over `https`.
- [ ] `example.com` leads to `www.example.com`.
- [ ] The main journeys and every form work from start to finish.
- [ ] Analytics receives data, after consent.
- [ ] `/robots.txt` allows search engines, and `/sitemap.xml` uses the right domain.
- [ ] Publishing a small change works.
- [ ] The page source doesn't contain `noindex`.

Then submit the sitemap. See [Tell search engines about the site](../seo/search-engine-settings.md#tell-search-engines-about-the-site).

## Going back

Agree before the launch what would make you go back. For example: the home page doesn't open, a main form fails, or personal information is exposed, and it can't be fixed within 30 minutes.

1. The release manager decides, and tells everyone.
2. The network team restores the DNS records or origin you wrote down.
3. Check that the old site works.
4. Find the cause, then plan a new date.

Keep the old site running for at least two weeks.

## The first two weeks

| When | Do this |
|---|---|
| First day | Watch errors and forms every hour |
| First week | Check "not found" pages each day, and add missing redirects |
| Second week | Compare visits, speed and search results with the old site |
| End | Hold a short review, return the DNS caching time to normal, and hand over to [everyday support](../../e-support-and-improve/incidents/index.md) |
