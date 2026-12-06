# Agent Skills Practical Module

A hands on workshop for developers and students who want to move from one off chat prompts to a repeatable workflow for AI coding agents. The module builds on GitHub's guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), including **Proof Agent** and **Data Forge**.

The full course is available online at [agentic.yosmel.no](https://agentic.yosmel.no) and runs at your own pace, completely free and doable without a credit card. You build your skills, scripts, and manifests step by step inside a dedicated `lab/` folder and test directly against the included zero dependency `demo-app/` server without risking code in your own projects.

## What this module covers

When you use AI through loose chat messages, your rules disappear as soon as the window closes. When you dump every rule into one large project file, the context window fills with noise and precision drops as tasks grow.

In this module you learn to structure agent assisted development across **three levels of control**. You combine portable `.agents/skills/` folders using `SKILL.md` and progressive disclosure at **Level 1**, lean `AGENTS.md` files for always on project rules at **Level 2**, and fast deterministic Node scripts wired into local `Stop` hooks and GitHub Actions at **Level 3**. You also set up an independent review agent with zero chat history that inspects raw `git diff` output before commit, along with a passive code map that keeps manual handover effortless. The same setup works across Google Antigravity, GitHub Copilot in VS Code, Cursor, and Claude Code.

## What you will build

The workshop includes a short onboarding section, five modules with ten core labs, practical integration exercises, and an optional closing challenge in a real codebase. All you need is Node.js, Git, and an AI coding tool of your choice.

| Module | What you build | Estimated time |
| :--- | :--- | :--- |
| Welcome | Introduction, open source workflow with fork, and setup of a free agent tool | About 20 min |
| Module 1. Foundations | Your first `AGENTS.md` enforcing modular CSS in `my-website/`, your first portable `SKILL.md` (`clean-ui`), and automatic discovery via `.agents/skills/` | 1 to 1.5 hours |
| Module 2. Proof Agent | A deterministic check script (`copy-guard` with `check-copy.mjs`), an independent verifier (`proof-verify` with `prepare-diff.mjs` and `proof.json`), automatic verification in `demo-app/`, and the three control levels | 1.5 to 2 hours |
| Module 3. Data Forge | The `project-init` scanner (`discover.mjs` and `project.manifest.json`), the phased `feature-slice` workflow with `references/`, manual API testing in Postman, Prettier in Phase 3, and autonomous execution in `demo-app/` | 2 to 2.5 hours |
| Module 4. Orchestration | Mechanical phase gates with a state file (`.build-state/` and `verify-phase.mjs`) chained with `proof-verify`, a lean Level 2 `AGENTS.md`, a local Level 3 `Stop` hook (`copy-guard-stop.mjs`), and automated checks in GitHub Actions | About 1 hour |
| Module 5. Ownership | An `AGENTS.md` tripwire, the `architecture-trail` skill, a searchable `Ctrl+F` code map in `docs/README.md`, compact architecture decision records (ADR) in `developerlog.md`, a 20 second handover drill, and an optional Pull Request challenge | 30 to 45 min |

## What you walk away with

After finishing all five modules, you have a working toolkit you can drop straight into school assignments, exams, and production codebases.

1. You can guide an AI agent across three clear control levels using short, focused `AGENTS.md` files and portable `.agents/skills/` folders that load detailed instructions only when relevant.
2. You can write small, deterministic Node scripts with zero heavy dependencies that catch violations with exit code `0` or `1`, and enforce them automatically through local `Stop` hooks and GitHub Actions.
3. You can run an independent verifier (**Proof Agent**) with no chat history that checks raw `git diff` against project rules in `proof.json` and returns `PASS`, `FAIL`, or `PARTIAL` with exact line numbers.
4. You can separate project facts into `project.manifest.json` (**Data Forge**) and ship features in three controlled phases with an approved plan, Prettier formatting, automated tests, and saved state in `.build-state/` across sessions.
5. You keep clear ownership of your codebase through a quiet `AGENTS.md` tripwire, a searchable `Ctrl+F` code map in `docs/README.md`, and concise architecture notes in `developerlog.md` so any developer can take over the keyboard in 20 seconds.

## How to get started

1. Open the course portal at [agentic.yosmel.no](https://agentic.yosmel.no). Your progress is saved locally in your browser with no login required.
2. Fork the repository at [github.com/yosang/agentic](https://github.com/yosang/agentic) to your own GitHub account and clone your fork locally, practicing standard open source workflows with Issues and Pull Requests along the way.
3. Open the project in your preferred agent tool and start Module 1. You can complete the entire workshop for free without a credit card using **Google Antigravity** or **GitHub Copilot in VS Code** (Free or GitHub Student Developer Pack), or use **Cursor** or **Claude Code**.

Plan for about **6 to 7.5 hours** of focused time in total. You can complete it over a quiet weekend or take one module per week alongside classes and work.
