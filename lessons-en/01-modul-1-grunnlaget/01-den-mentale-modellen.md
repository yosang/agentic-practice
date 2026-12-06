---
title: "The mental model"
description: "How to avoid bloated rulebooks on disk and split the work cleanly between chat, AGENTS.md, scripts, and Agent Skills."
order: 1
duration: "5 min"
kind: "fagstoff"
---

## Avoid the bloated rulebook

In the welcome section, we saw why rules in a long chat get buried after a few rounds. When developers first move their rules onto disk, many fall straight into the next trap and dump everything into one massive instruction file.

If you drop in a 500 line file that loads on startup, the model has to read all 500 lines on every single message, even when you only ask it to move a button. You end up with the same noise as a long chat, where important architecture rules drown in thirty tiny style preferences.

## Three tools with three different jobs

That is why experienced developers draw a clear line between what stays in memory at all times and what only gets loaded when needed.

| Tool | When it loads | What belongs here |
| :--- | :--- | :--- |
| **Chat** | Only in the conversation you have open right now | The specific request for the task you are solving right now. Disappears when the chat closes. |
| **`AGENTS.md`** | Always on startup in the project | Only the fixed guardrails for this exact project (folder structure, architecture, and test command). Keep it short, under 50 to 80 lines. |
| **Agent Skills (`SKILL.md`)** | Only the name and short description on startup | Repeatable procedures, checklists, and scripts that only open when the task actually matches. |

## Four questions before you write a rule

1. Does the agent need to know this on **every single task** in this project? Add a short line to `AGENTS.md`.
2. Can a tool check it mechanically with a **yes or no**? Use a tool instead of a long written explanation.
3. Is this a repeatable procedure that is **only needed for certain jobs**? Pack it into its own `SKILL.md` so it does not take up space the rest of the time.
4. Is it just a local code preference (like `for...of` versus `.map()`)? Do not write a rule. Less micromanagement leads to cleaner problem solving.

Before we write our own `AGENTS.md` in Lab 1, let us take a quick look at a real `AGENTS.md` that is already sitting in the root of this project.
