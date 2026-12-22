---
title: Recommended conventions
sidebar_position: 4
description: Commit messages, automatic checks and written project rules.
tags: [Repository, Linting, Commit messages]
---

Agree these conventions at the start of the project, so that reviews can focus on the change itself.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): a type, the area changed and a short description.

```text
feat(cards): add image ratio option
fix(header): close menu on Escape
```

| Type | Use it for |
|---|---|
| `feat` | A new feature or option |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `refactor` | Code changes that don't affect behaviour |
| `chore` | Maintenance, such as updating dependencies |

## Automatic checks

| When | What runs | How it is set up |
|---|---|---|
| Before a commit | Linting | Add a Git hook, for example with [Husky](https://typicode.github.io/husky/). |
| On every push | `npm run lint` | Included in both boilerplates as a GitHub Actions workflow. |

The Universal Editor boilerplate already includes Husky, but its hook only rebuilds the combined JSON files. Add linting to it yourself.

Run the same checks on your computer:

```bash
npm run lint
```

Many problems can be fixed automatically:

```bash
npm run lint:fix
```

## Written project rules

Keep the project's rules in the repository, where developers and AI coding tools can find them. Both boilerplates include `AGENTS.md` and `CONTRIBUTING.md` to build on. Record at least:

- the branch flow and naming
- the agreed breakpoints and design tokens
- the files nobody should edit, such as `scripts/aem.js`
- what a pull request must include, such as a preview URL that shows the change
