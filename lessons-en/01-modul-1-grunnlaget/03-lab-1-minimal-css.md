---
title: "Lab 1. Your first AGENTS.md"
description: "Use a simple AGENTS.md to get the agent building modular HTML and CSS with variables and @import, straight from core frontend fundamentals."
order: 3
duration: "25 min"
kind: "lab"
---

## Why we start with plain HTML and CSS

If you ask an AI model to build a webpage without guardrails, you almost always get one long file full of inline styles, one huge CSS file with hardcoded hex colors, and unnecessary JavaScript just to toggle a mobile menu.

In frontend fundamentals, you learn to build clean architecture without frameworks, splitting CSS into small reusable files with variables and `@import`.

In this first exercise, you will not write CSS yourself. You will write a short `AGENTS.md` that gets an AI agent to follow that exact structure on the first try.

## Step 1. Create the practice folder

Make sure you have the root `agentic` folder open as your active workspace in your editor. Run the command for your operating system from the project root.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/my-website
```

```bash
# Mac and Linux
mkdir -p lab/my-website
```

## Step 2. Write the rules in lab/my-website/AGENTS.md

Create the file `lab/my-website/AGENTS.md` and paste in the content below. Read through the bullet points so you can see how concrete and short they are.

```markdown
# Rules for HTML and CSS in this folder

Build clean, semantic HTML and modular CSS without JavaScript or external frameworks.

## Architecture and structure

- `index.html` must only link to `css/styles.css`. No inline `style=""` attributes or `<style>` blocks.
- `css/styles.css` must only contain `@import url(...)` lines, no direct CSS rules.
- Put the base files (`variables.css`, `reset.css`, and `layout.css`) in `css/imports/`, and split components into their own CSS files under `css/`.
- Collect colors, spacing, and border radius as CSS variables in `:root` inside `variables.css` and use them consistently.
- Write mobile first, responsive CSS, including a simple navigation that works on both mobile and desktop without JavaScript.
```

The whole file is ten lines long. Notice what we deliberately did *not* write. We did not micromanage variable names, pixel values, or the exact way the mobile menu is coded. The agent has room to solve the details itself inside the fixed boundaries.

## Step 3. Let the agent build the site inside the guardrails

Make sure you have the workshop repo open as your active workspace in your editor. Open a new chat and send this short prompt, without mentioning `AGENTS.md` at all.

> Build a simple product page inside `lab/my-website/` with a header, an intro section with two buttons, a grid with four cards, a sidebar, and a footer.

Watch what happens. You do not need to remind the agent about `AGENTS.md`. As soon as it starts working in `lab/my-website/`, it spots the rules in that folder on its own and follows your structure, while picking its own details inside those boundaries.

![The agent finds AGENTS.md on its own and builds modular CSS without you mentioning the rules file in your prompt](/images/lab-1-agents-md-result.jpg)

## Step 4. Check the result in code and in the browser

Once the agent finishes, run two quick checks.

1. Open `lab/my-website/css/styles.css`. Confirm that it *only* contains `@import url(...)` lines, that `variables.css`, `reset.css`, and `layout.css` sit neatly inside `css/imports/`, and that `index.html` has zero inline CSS and zero JavaScript.
2. Open `lab/my-website/index.html` directly in your browser (double click the file or use Live Server), and resize the browser window narrow and wide to check that the layout and navigation respond properly.

You have now seen a sharp `AGENTS.md` in action. In the rest of Module 1, we look at where `AGENTS.md` stops being enough, and how we move reusable design and copy rules out into our first **Agent Skill** (`SKILL.md`).
