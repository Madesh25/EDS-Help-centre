---
title: "Step 3: Run it on your computer"
sidebar_position: 4
description: Download the code and see your changes as you save.
tags: [Getting started, AEM CLI]
---

**Result:** your site opens at `http://localhost:3000` and updates when you save a file.

## Steps

1. In your terminal, go to the folder where you keep projects.
2. Download the repository, using your own names:

   ```bash
   git clone https://github.com/<owner>/<repo>.git
   ```

3. Go into the folder and install the project's tools:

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

Your browser opens `http://localhost:3000`. Leave the terminal open while you work. To stop the server, press `Ctrl + C`.

## Try a change

1. Open the project folder in your code editor.
2. Open `styles/styles.css` and find the line that starts with `--link-color`.
3. Change the colour to `green` and save.
4. Look at the browser. Links should turn green without a refresh.
5. Undo the change and save again.

## What is happening

The local server combines two things:

- **code** from your computer, including changes you haven't committed
- **content** from the preview site, so a page must be previewed before you can see it here

## If something is wrong

| What you see | What to do |
|---|---|
| Page not found (404) | Preview the page first, as in [step 2](./step-2-create-the-site.md). |
| "Could not read package.json" | You are in the wrong folder. Use `cd` to go into the repository folder. |
| Port 3000 is in use | Run `aem up --port 3001` and open `http://localhost:3001`. |
| 401 or "unauthorised" | The preview site is protected. Sign in when asked, or ask your administrator for access. |
