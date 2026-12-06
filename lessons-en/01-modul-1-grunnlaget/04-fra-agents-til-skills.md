---
title: "From AGENTS.md to SKILL.md"
description: "Why we do not put every design and writing rule into AGENTS.md, and how a SKILL.md folder works with progressive loading."
order: 4
duration: "7 min"
kind: "fagstoff"
---

## When AGENTS.md alone is not enough

In Lab 1, `AGENTS.md` worked great because the rules were short and locked down the architecture inside `lab/my-website/`. Still, if you open the page the agent just built and look closely, you will often spot typical AI habits. Language models love sprinkling tiny badges above headings, em dashes (`—`) in body text, heavy drop shadows on cards, and generic marketing copy.

The temptation is to paste thirty new rules about design and writing straight into `AGENTS.md`. If you do that, you are right back in the trap from lesson 1, filling the entire context window with style rules on every single message. On top of that, you would have to copy those same rules by hand into your next project.

## How an Agent Skill is structured

The fix is to move reusable checklists, design standards, and workflows out into dedicated folders called **Agent Skills**. Each folder has a `SKILL.md` file and optionally two subfolders named `references/` and `scripts/`.

```text
my-skill/
├── SKILL.md          # Short main file with YAML frontmatter at the top and clear rules
├── references/       # Extra checklists or templates read only when needed
└── scripts/          # Small Node or Bash scripts that run exact checks
```

## Loading in three steps

This way of loading information is called *progressive disclosure*. The agent reads the folder in three clear stages so the context window stays clean.

| Stage | What the agent reads | Why it saves context |
| :--- | :--- | :--- |
| On startup | Only `name` and `description` at the top of `SKILL.md` | Costs just 20 to 40 words per skill |
| When a task matches | The rest of `SKILL.md` itself (ideally under 100 to 150 lines) | Only loads when you actually ask for that kind of work |
| During execution | Only the single file in `references/` or single script in `scripts/` that is needed | Heavy tables and checks stay completely out of memory otherwise |

Think of the folder like a toolbox where `name` and `description` are the label on the outside telling the agent whether to open the box at all. The format follows the open standard at [agentskills.io](https://agentskills.io), so the exact same folder works across Antigravity, GitHub Copilot, Claude Code, and Cursor (*Build once, run on any agent*).

In the next lesson, you will build your very first `SKILL.md` (no Node code or scripts yet) to strip typical AI habits out of the webpage you built in Lab 1.
