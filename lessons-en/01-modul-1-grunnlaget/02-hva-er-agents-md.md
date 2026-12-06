---
title: "What a real AGENTS.md looks like"
description: "Open the AGENTS.md file already sitting in the root of this project and see why Next.js puts it there automatically."
order: 2
duration: "6 min"
kind: "fagstoff"
---

## Open AGENTS.md in the root of this project

Before we write our own file, you already have a real example right in front of you. Open the file `AGENTS.md` in the root of this project (right next to `package.json` and `README.md`).

Inside, you will find a block that starts roughly like this.

```markdown
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes. Read the relevant guide in
`node_modules/next/dist/docs/` before writing any code.

<!-- END:nextjs-agent-rules -->
```

Many people pause the first time they see this file and wonder where it came from. The answer shows the whole point of `AGENTS.md` in practice.

## Why Next.js left this note behind

The course site you are reading right now is built with Next.js 16. The team behind Next.js knows that almost every AI model was trained on older code from Next.js 13 and 14. Without guidance, an agent will write outdated code that breaks or uses deprecated APIs.

So Next.js does two smart things automatically when you run `npm run dev` or `npm run build`.

1. It places up to date documentation locally inside `node_modules/next/dist/docs/`.
2. It generates that short `AGENTS.md` file in the project root telling any AI agent to check the local docs before writing code.

> This is the entire principle behind what we are going to build in this workshop.

## Three things worth noticing

First, the file is short. Next.js did *not* paste a hundred pages of documentation into `AGENTS.md`. They only added a short warning of a few lines and pointed to where the details live on disk.

Second, you can have separate `AGENTS.md` files in subfolders. The file in the root applies to the Next.js course site itself. When you work in a subfolder (like `lab/` or `demo-app/`), that subfolder can have its own local `AGENTS.md` with rules just for that part.

Third, you set the boundaries. Just like Next.js stops the agent from writing outdated framework code, in the next lesson you will write your very first `AGENTS.md` to get the agent writing clean, modular HTML and CSS the way you learn it in frontend studies.
