---
title: 6. Code repository
sidebar_position: 1
description: Platform accounts, tools, repository creation, structure and branching.
sidebar_custom_props:
  summary: Accounts, tools, branches
tags: [Repository]
---

import DocCardList from '@theme/DocCardList';

The code repository holds the JavaScript, CSS, icons, fonts and configuration that define the presentation and behaviour of the site. Edge Delivery Services (EDS) serves these files directly, without a build step.

Pages and authored images are **not** stored in the repository. They are managed in the authoring tool and delivered to EDS separately.

**Responsibility:** a developer creates the repository, and the tech lead sets the branch rules.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] Every developer has an account and the required tools.
- [ ] The repository was created from the boilerplate that matches your authoring approach.
- [ ] `main` is protected and needs a reviewed pull request.
- [ ] The team has agreed the branch flow and naming.
- [ ] Linting runs on every push.
- [ ] Project rules are written down in the repository.
