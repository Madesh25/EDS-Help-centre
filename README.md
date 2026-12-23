# EDS Help Centre

A help centre for building and running websites on AEM Edge Delivery Services, built with [Docusaurus](https://docusaurus.io/).

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm start
```

`npm run build` creates the finished site in `build/` and fails on broken links. Search works only in the finished site, so use `npm run build` and then `npm run serve` to try it.

## Publishing

Every merge to `main` publishes the site to <https://madesh25.github.io/EDS-Help-centre/>. The **Publish** workflow does this, and sets the address for you.

It needs one setting, once: **Settings > Pages > Source: GitHub Actions**. To publish again by hand, open **Actions > Publish** and select **Run workflow**.

To use another host, set `SITE_URL` and `BASE_URL` when you build.

## Content plan

One pull request each, in this order. The highest-risk sections come first.

- [x] Site and 21-section outline
- [x] 5. Code repository
- [x] Getting started: an end-to-end quick start
- [x] 1. Document control
- [x] 2. Solution overview
- [x] 4. Prerequisites
- [x] 6. Repo link
- [x] 11. Release
- [x] 13. Publishing
- [x] 7. EDS configuration
- [x] 8. AEM author setup
- [x] 9. Dev standards
- [x] 12. Content authoring
- [x] 14–17. SEO, Security, Go-live, Monitoring
- [x] 18–20. Incidents, Change control, Training
- [x] 3 and 21. Roles, Appendices
- [x] 10. CI/CD, for GitHub and Azure DevOps

### Before you rely on this SOP

The Word SOP doesn't cover these points, so the pages contain suggestions. Confirm or replace them:

- **10. CI/CD:** the Azure DevOps procedures, on the project's own Cloud Manager program and Azure DevOps organisation
- **13. Publishing:** who approves each type of content
- **15. Security:** headers, consent rules and access reviews, with the security and privacy teams
- **16. Go-live:** who decides, and what would make you go back
- **18. Incidents:** severity levels, response times and the Adobe support route
- **19. Change control:** who approves each type of change, and quiet periods

Also follow the steps once on a real EDS site, and correct any button names that differ.
