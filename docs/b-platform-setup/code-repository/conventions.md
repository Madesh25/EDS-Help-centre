---
title: Recommended conventions
sidebar_position: 4
description: Commit messages, automated checks and project documentation.
tags: [Repository, Linting, Commit messages]
---

Agree these conventions at the start of the project.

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
| `refactor` | Code changes that do not affect behaviour |
| `chore` | Maintenance, such as updating dependencies |

## Automated checks

| Trigger | Check | Configuration |
|---|---|---|
| Before a commit | Linting | Add a Git hook, for example with [Husky](https://typicode.github.io/husky/). |
| On every push | `npm run lint` | Included in both boilerplates as a GitHub Actions workflow. For Azure Pipelines, see [CI/CD with Azure DevOps](../../c-build-and-publish/ci-cd/azure-devops.md). |

The Universal Editor boilerplate already includes Husky, but its hook only rebuilds the combined JSON files. Extend the hook to include linting.

Run the checks locally:

```bash
npm run lint
```

Apply automatic corrections:

```bash
npm run lint:fix
```

## Project documentation

Maintain the project rules in the repository, where they are available to developers and AI coding tools. Both boilerplates include `AGENTS.md` and `CONTRIBUTING.md` to build on. Record at least:

- the branch flow and naming
- the agreed breakpoints and design tokens
- files that must not be edited, such as `scripts/aem.js`
- what a pull request must include, such as a preview URL that shows the change
