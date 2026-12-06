---
title: "Lab 9. GitHub Actions and reuse"
description: "Run your check scripts automatically at Level 3 in GitHub Actions, and use a short checklist when moving skills into your own projects."
order: 3
duration: "20 min"
kind: "lab"
---

## Why the checks also belong in GitHub Actions

A local skill helps you while you are sitting in your editor. When you also put your fast Node scripts at **Level 3** in **GitHub Actions**, you catch mistakes even if someone on your team pushes quickly from another machine without having the agent skills set up locally.

You might wonder why you still need regular CI when you can hook AI agents straight onto pull requests in GitHub. The difference comes down to predictability.

A GitHub Action is 100 percent deterministic because it runs `npm test` and `check-copy.mjs` mechanically with exit code `0` or `1`. It does not hallucinate, costs zero tokens, and can be set as a hard requirement before a branch is allowed to merge into `main`.

At the same time, the check is identical for the whole team. The workflow lives in `.github/workflows/` and runs the same way for everyone who pushes, no matter what editor or model they use (or even if they write every line by hand).

Here `check-copy.mjs` only checks copy and headings, but using the exact same recipe, small Node scripts in CI can stop leaked API keys, broken links, oversized image files, or forbidden imports before code ever reaches `main`.

> **Active workspace.** Work from the root `agentic` folder so `.github/workflows/` ends up right at the root of your Git repo.

## Step 1. Add a fast workflow in GitHub Actions

Create `.github/workflows/skills-check.yml` at the root of the project and paste the setup below.

```yaml
name: Skills and quality check

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Run tests in demo-app
        working-directory: demo-app
        run: npm test

      - name: Run copy check on demo-app
        run: node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Because both the server code in `demo-app` and `check-copy.mjs` only use built in Node modules at runtime, the CI job does not even need to spend time on `npm install`.

## Step 2. Commit, push, and check Actions on GitHub

Now save the skills you built in `lab/`, the filter feature, `AGENTS.md`, and hooks from Lab 7 and Lab 8 in `demo-app/`, and the new workflow in `.github/`, and push everything up to your own fork on GitHub. (The `.build-state/` folder is already in `.gitignore`, so temporary state files are automatically left out.)

```bash
git add lab demo-app .github
git commit -m "Add skills, hooks, and GitHub Actions check"
git push
```

Open your fork on GitHub in the browser and click the **Actions** tab at the top (click the green confirmation button if GitHub asks to enable workflows for the first time in a fork). There you will see **Skills and quality check** finish with a green checkmark in just a few seconds!

If you are only working locally without your own fork on GitHub, the `git commit` command above is enough so `demo-app/` has a clean starting point before Module 5.

## Checklist before reusing a skill in your own projects

The folders you now have sitting in `demo-app/.agents/skills/` and `lab/skills/clean-ui` already use local `.agents/skills/` paths and can be copied straight into new projects. Feel free to look back at [Where skills live](/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills) when choosing between a project folder and a global folder.

Run quickly through these four questions before sharing or moving a skill elsewhere.

1. Does `SKILL.md` contain zero project names, zero hardcoded paths to `lab/`, and zero secrets?
2. Is the main `SKILL.md` file short (under 100 to 150 lines) with detailed phases tucked into `references/`?
3. Does `description` at the top clearly state both *what* the skill does and *when* it should trigger?
4. Do all scripts in `scripts/` return exit code `0` on a pass and `1` on a rule violation?

If you can answer yes to all four, you have built a clean, portable Agent Skill. With that, your entire orchestration chain is in place both locally and in CI. In the fifth and final module, we solve what happens when an agent has been building code for weeks and you want to take back the keyboard without losing track of the codebase.
