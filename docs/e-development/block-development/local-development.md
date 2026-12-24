---
title: Local development
sidebar_position: 1
description: Local server setup and live reload.
tags: [AEM CLI]
---

**Outcome:** the site runs at `http://localhost:3000` and reloads when a file is saved.

## Procedure

1. In a terminal, open the project directory.
2. Clone the repository:

   - **Azure DevOps:**

     ```bash
     git clone https://dev.azure.com/<organisation>/<project>/_git/<repo>
     ```

   - **GitHub:**

     ```bash
     git clone https://github.com/<owner>/<repo>.git
     ```

3. Install the project dependencies:

   ```bash
   cd <repo>
   ```

   ```bash
   npm install
   ```

4. Start the local server:

   ```bash
   aem up
   ```

The browser opens `http://localhost:3000`. The server runs until it is stopped with `Ctrl + C`.

## Validate live reload

1. Open `styles/styles.css` and find the line that starts with `--link-color`.
2. Change the value to `green` and save. Links change colour without a page refresh.
3. Revert the change.

## Local server behaviour

The local server combines two sources:

- **code** from the local working copy, including uncommitted changes
- **content** from the preview site. A page must be previewed before it is available locally.

## Troubleshooting

| Symptom | Resolution |
|---|---|
| Page not found (404) | Preview the page first, as described in [Verify the connection](../../d-eds-configuration/connect-the-site/check-the-connection.md). |
| "Could not read package.json" | The command was run outside the repository. Change to the repository directory. |
| Port 3000 is in use | Run `aem up --port 3001` and open `http://localhost:3001`. |
| 401 or "unauthorised" | The preview site is protected. Sign in when prompted, or request access from the site administrator. |

## Next step

[Example block](./example-block.md)
