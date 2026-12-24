# EDS Help Centre

Docusaurus site for the AEM Edge Delivery Services SOP. See `README.md` for commands and the content plan.

## Working rules

- Work on a new branch. When the task is finished and `npm run build` passes, open a pull request to `main`. Never merge it yourself.
- Open one pull request at a time, following the structure in `README.md`. Update that table when a section changes.
- Don't mix this site into an EDS code repository: everything in those is served publicly.

## Content

- Each section is a folder under `docs/<part>/<section>/`. Keep the numbered titles; the contents tree and home page outline are generated from them.
- `sidebar_custom_props.summary` is the short text shown on the home page outline.
- `tags` feed the A–Z index. Reuse an existing tag before adding one.
- Give notice boxes a title in square brackets: `:::note[Title]`.
- Write in professional, concise British English. Use neutral headings such as Prerequisites, Procedure, Verification and Troubleshooting. Avoid conversational questions, reassurance and beginner-style wording such as "Step 1: Set up your computer". Link to Adobe's documentation rather than copying it.
- This repository is public: no client names, credentials or internal URLs.
- Explain a process or structure with a picture where it helps. Wrap it in `<Figure caption="…">`, with a blank line either side of the Markdown image and full alt text. Screenshots from Adobe, Microsoft or GitHub documentation need a "Source" in the caption and an entry in `THIRD-PARTY-NOTICES.md`. Diagrams are SVG in the site's green, blue and orange.
- Write for a technical reader without prior EDS experience, but do not say so on the page. Explain a term on first use or add it to Key terms. Every procedure ends with what the reader should see and what to do if it fails.
- Test code samples on Adobe's boilerplates before publishing them.
