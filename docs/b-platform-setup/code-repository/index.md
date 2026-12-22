---
title: 5. Code repository
sidebar_position: 1
description: Create, organise and protect the repository that holds your site's code.
sidebar_custom_props:
  summary: Branches, policies
tags: [Repository]
---

import DocCardList from '@theme/DocCardList';

The code repository holds the JavaScript, CSS, icons, fonts and configuration that decide how your site looks and behaves. Edge Delivery Services (EDS) serves these files as they are, with no build step.

Pages and authored images are **not** kept here. Authors create them in the authoring tool, and they reach EDS separately.

**Who does this:** a developer creates the repository, and the tech lead sets the branch rules.

## Topics in this section

<DocCardList />

## Section checklist

- [ ] The repository was created from the boilerplate that matches your authoring approach.
- [ ] `main` is protected and needs a reviewed pull request.
- [ ] The team has agreed the branch flow and naming.
- [ ] Linting runs on every push.
- [ ] Project rules are written down in the repository.
