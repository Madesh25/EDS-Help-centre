# EDS Help Centre

Docusaurus site for the AEM Edge Delivery Services SOP. See `README.md` for commands and the content plan.

## Working rules

- Work on a new branch. When the task is finished and `npm run build` passes, open a pull request to `main`. Never merge it yourself.
- Open one pull request at a time, following the content plan in `README.md`. Tick off the item in the same pull request.
- Don't mix this site into an EDS code repository: everything in those is served publicly.

## Content

- Each section is a folder under `docs/<stage>/<section>/`. Keep the numbered titles; the contents tree and home page outline are generated from them.
- `sidebar_custom_props.summary` is the short text shown on the home page outline.
- `tags` feed the A–Z index. Reuse an existing tag before adding one.
- Give notice boxes a title in square brackets: `:::note[Title]`.
- Write in plain British English. Link to Adobe's documentation rather than copying it.
- This repository is public: no client names, credentials or internal URLs.
- Explain a process or structure with a picture where it helps. Wrap it in `<Figure caption="…">`, with a blank line either side of the Markdown image and full alt text. Diagrams are SVG in the site's green, blue and orange.
