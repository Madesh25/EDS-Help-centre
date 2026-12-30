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

## Structure

The sections follow the order in which a project is delivered. All are written.

| Part | Sections |
|---|---|
| A. Overview | 1. Introduction, 2. EDS overview, 3. Project planning |
| B. AEM | 4. Adobe and AEM setup, 5. Authoring setup |
| C. Azure DevOps and GitHub | 6. Code repository, 7. CI/CD |
| D. EDS configuration | 8. Connect the site, 9. Site configuration |
| E. Development | 10. Block development, 11. Release |
| F. Content | 12. Content authoring, 13. Publishing, 14. SEO |
| G. CDN and go-live | 15. Security, 16. CDN, 17. Go-live |
| H. Operations | 18. Monitoring, 19. Incidents, 20. Change control, 21. Training, 22. Project audit, 23. Appendices |

### Before you rely on this SOP

The Word SOP doesn't cover these points, so the pages contain suggestions. Confirm or replace them:

- **4. Adobe and AEM setup:** the button names, on the project's own Adobe organisation
- **7. CI/CD:** the Azure DevOps procedures, on the project's own Cloud Manager program and Azure DevOps organisation
- **13. Publishing:** who approves each type of content
- **15. Security:** headers, consent rules and access reviews, with the security and privacy teams
- **17. Go-live:** who decides, and what would make you go back
- **19. Incidents:** severity levels, response times and the Adobe support route
- **20. Change control:** who approves each type of change, and quiet periods
- **22. Project audit:** the severity levels, and the checks that the project requires

Also follow the steps once on a real EDS site, and correct any button names that differ.

## Third-party images

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
