---
title: "Lab 2. Your first SKILL.md"
description: "Build a clean, portable SKILL.md without scripts that strips typical AI habits like badges, em dashes, and fluff out of my-website."
order: 5
duration: "20 min"
kind: "lab"
---

## From architecture rules to reusable quality

In Lab 1, `AGENTS.md` gave you a clean file structure, but the design and copy inside `lab/my-website/` were still left to the language model's default habits. Now you will build your very first portable **Agent Skill** named `clean-ui` inside `lab/skills/clean-ui/SKILL.md`. It uses no Node scripts yet, just plain Markdown with a sharp YAML block at the top.

The point is to keep `lab/my-website/AGENTS.md` lean at ten lines, while giving yourself a reusable quality skill you can bring into any website you build later.

## Step 1. Create the skill folder

Run the command for your operating system from the root of the project (`agentic`).

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/clean-ui
```

```bash
# Mac and Linux
mkdir -p lab/skills/clean-ui
```

## Step 2. Write lab/skills/clean-ui/SKILL.md

Create the file `lab/skills/clean-ui/SKILL.md` and paste in the content below.

```markdown
---
name: clean-ui
description: >-
  Removes typical AI habits from HTML, CSS, and UI copy. Use when building
  or cleaning up a website to strip unnecessary badges, em dashes, heavy
  card shadows, and generic filler copy.
---

# clean-ui

Language models easily fall back on the same visual and writing habits
(small decorative tags above headings, em dashes in body text, and heavy
card shadows). This skill tightens both the design and the copy.

## Interface and CSS rules

- Remove unnecessary badges, pill labels, and small tags above headings
  and product cards that only repeat obvious information.
- Avoid heavy `box-shadow` effects on cards. Use calm surfaces, thin
  `1px` borders, and clear spacing between elements instead.
- Keep headings clean without colons (write `My products` instead of
  `Overview: My products`).

## Copy rules

- Never use em dashes (`—` or `–`) or middots (`·`) in visible text.
  Use normal commas, periods, or conjunctions instead.
- Cut exaggerated marketing copy and filler sentences. State clearly and
  briefly what the product actually does.
```

Notice two things here. The skill does not mention `my-website` once, so you can reuse it on any future project, and the `description` at the top states clearly both *what* it does and *when* to use it.

## Step 3. Run the skill on your webpage from Lab 1

Open a new chat in your editor with `agentic` as the active workspace and send this short prompt.

> Use `lab/skills/clean-ui` to review and clean up the HTML, CSS, and copy inside `lab/my-website/`.

## Step 4. Compare before and after

Reopen `lab/my-website/index.html` in your browser and inspect the changes with `git diff` or in your editor.

1. Unnecessary badges, decorative copy, and em dashes are gone, and the cards sit much more calmly on the page.
2. `lab/my-website/AGENTS.md` is still just as short and clean as when you wrote it in Lab 1.

## Do you always have to mention clean-ui by hand

If you delete the contents of `lab/my-website/` right now and ask for a new webpage without mentioning `clean-ui`, the agent will **not** pick it up on its own yet. That is because `lab/skills/` is only our workshop practice folder and not a path the editor scans automatically. In the next lesson, you will see exactly where skills need to live to be discovered automatically, and how to decide between project folders and global skills.
