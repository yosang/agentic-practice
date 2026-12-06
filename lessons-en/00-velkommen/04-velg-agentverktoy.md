---
title: "Choose your agent tool"
description: "Here are free tools you can use for the entire workshop without entering a payment card."
order: 4
duration: "6 min"
kind: "fagstoff"
---

## What a coding agent actually is

If you have only used ChatGPT or Gemini in the browser before, you are used to copying code back and forth by hand. A **coding agent** sits right inside your code editor. It can read the files in your project, run terminal commands (like `npm test`), propose edits across multiple files, and wait for your approval.

Because everything we build in this workshop (`AGENTS.md`, `SKILL.md`, and plain Node scripts) is just open text files, the setup works the same way no matter which agent tool you choose.

## Free tools without a payment card

You do not need to pay anything or enter a bank card to finish this entire workshop. Here is an honest overview of the options.

| Tool | Free without a card | What you get | Best fit for |
| :--- | :--- | :--- | :--- |
| **Google Antigravity** | Yes (regular Google account) | Dedicated editor with built in agent, file access, terminal, and a weekly free quota | Getting started in two minutes with support for subagents and `.agents/skills/` |
| **GitHub Copilot in VS Code** | Yes (GitHub Free or **GitHub Student Pack**) | Built in chat and agent mode right inside VS Code, with an extended free quota for students | Anyone already using VS Code at school who wants to use their student email |
| **Cursor** | Yes (Hobby tier) | VS Code based editor with agent mode and a limited free quota | Anyone who wants to try Cursor before deciding whether to pay later |
| **Claude Code** | No (requires a paid plan or a card for API billing) | Terminal based agent with strong reasoning | Only relevant if you already have a paid subscription |

If you want to experiment later with fully open VS Code extensions (like **Cline** or **Continue**), you can also hook them up to free keys from Google AI Studio or local models via **Ollama**. For this workshop, though, **Google Antigravity** or **GitHub Copilot in VS Code** is by far the easiest place to start.

## How to set up one of the two easiest free options

### Option A. Google Antigravity

1. Download **Google Antigravity** and sign in with your regular Google account (no card required).
2. Choose **Open Folder** and open the folder for your own fork of `agentic`.
3. You now have the editor, terminal, and agent panel ready to go.

### Option B. VS Code with GitHub Copilot Student

1. Go to [education.github.com](https://education.github.com) and apply for the **GitHub Student Developer Pack** with your student ID or school email (completely free, no card). While you wait for approval, regular **GitHub Copilot Free** also works.
2. Open **VS Code**, go to Extensions (`Ctrl + Shift + X` on Windows or `Cmd + Shift + X` on Mac), and install **GitHub Copilot** and **GitHub Copilot Chat**.
3. Sign in with your GitHub account in the bottom left corner of VS Code, open the `agentic` folder, and switch the chat panel to **Agent** mode.

Once you have either tool open with your own fork of `agentic` as the active workspace, you are ready for Module 1.
