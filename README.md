# EDS Help Centre

A help centre for building and running websites on AEM Edge Delivery Services, built with [Docusaurus](https://docusaurus.io/).

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm start
```

`npm run build` creates the finished site in `build/` and fails on broken links. Search works only in the finished site, so use `npm run build` and then `npm run serve` to try it.

Set `SITE_URL` and `BASE_URL` when building for a real address.

## Content plan

One pull request each, in this order. The highest-risk sections come first.

- [x] Site and 20-section outline
- [x] 5. Code repository
- [x] Start here: an end-to-end guide for newcomers
- [x] 1. Document control
- [x] 2. Solution overview
- [x] 4. Prerequisites
- [x] 6. Repo link
- [x] 10. Release
- [x] 12. Publishing
- [ ] 7. EDS configuration
- [ ] 8. AEM author setup
- [ ] 9. Dev standards
- [ ] 11. Content authoring
- [ ] 13–16. SEO, Security, Go-live, Monitoring
- [ ] 17–19. Incidents, Change control, Training
- [ ] 3 and 20. Roles, Appendices

### Topics the Word SOP does not cover

Add these to their sections, and confirm the details with the team where they depend on company policy.

- **7. EDS configuration:** who can change settings, protecting the preview site, custom headers, backing up the configuration
- **8. AEM author setup:** translation and multiple sites
- **12. Publishing:** confirm the suggested approval table with the content owners
- **14. Security:** security headers, access reviews, privacy and cookie policy
- **15. Go-live:** cutover plan, who decides to go or stop, support after launch
- **16. Monitoring:** uptime checks, alerts, regular health audits
- **17. Incidents:** severity levels, response times, who to contact, raising an Adobe ticket
- **18. Change control:** who approves each type of change
- **19. Training:** learning paths for authors and developers
