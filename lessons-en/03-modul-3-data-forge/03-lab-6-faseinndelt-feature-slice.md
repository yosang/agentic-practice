---
title: "Lab 6. Phased building with feature-slice"
description: "Build a three phase workflow with separate files in references/ per phase, and use it to add a new endpoint to demo-app."
order: 3
duration: "40 min"
kind: "lab"
---

## How to stop an agent from running off with the wrong solution

Have you ever asked an AI agent for a new feature, only to watch it edit six files in a row with a data model you never wanted?

In this lab you will build the `feature-slice` skill, which enforces a healthy three step rhythm. Instead of stuffing every rule into one long `SKILL.md`, we put the instructions for each phase in its own file under `references/`.

```text
lab/skills/feature-slice/
├── SKILL.md
└── references/
    ├── phase-1-plan.md
    ├── phase-2-build.md
    └── phase-3-verify.md
```

That way the agent only loads the rules for the phase it is actually in, and stops for your approval before a single line of code is written.

> **Active workspace.** Keep working from the root folder `agentic`.

## Step 1. Create the folders

Run the command for your operating system from the root of `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/feature-slice/references
```

```bash
# Mac and Linux
mkdir -p lab/skills/feature-slice/references
```

## Step 2. Write the three phase files in references/

Create `lab/skills/feature-slice/references/phase-1-plan.md`.

```markdown
# Phase 1. Plan and scope

Do not edit code in this phase.

1. Read the project manifest (`project.manifest.json` in the project, or the
   matching `.manifest.json` file under `lab/manifests/`) to check the
   framework and test commands.
2. Read only the 2 to 3 files directly affected by the task.
3. Write a short plan of at most 10 lines listing which files will change,
   what data model or API contract is being added, and which edge cases need
   to be handled.
4. STOP and wait for the user to approve the plan before moving to Phase 2.
```

Create `lab/skills/feature-slice/references/phase-2-build.md`.

```markdown
# Phase 2. Focused build

Build only what was approved in Phase 1.

1. Keep the change small and focused (ideally under 150 to 200 lines).
2. Do not clean up or rewrite unrelated code in the same pass.
3. Update or add at least one test that proves the new feature works.
4. Move straight to Phase 3 once the change is saved on disk.
```

Create `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
# Phase 3. Stabilize and verify

1. Run all available commands from `manifest.commands` (`test`, `typecheck`,
   `lint`, `build`). Skip only commands that are `null`.
2. If a command fails, fix the issue and run it again (max 3 attempts).
3. Remove any temporary debug code or unused variables.
4. Report the exact files that changed and which commands passed.
```

## Step 3. Write the main SKILL.md file

Create `lab/skills/feature-slice/SKILL.md`. Notice how short and readable the main file stays when the detailed steps live in `references/`.

```markdown
---
name: feature-slice
description: >-
  Builds a new feature step by step in three phases (plan, focused build and
  verify) guided by the project manifest. Use when adding a new feature, a new
  API endpoint or a new UI component.
---

# feature-slice

Step by step building that keeps context usage low and prevents the agent
from writing code before the plan is approved.

## Prerequisite

Read the project manifest before starting (`project.manifest.json` or the
matching file under `lab/manifests/`). If it does not exist, or if
`package.json` or `discover.mjs` is newer than the manifest, run
`project-init` (`discover.mjs`) first so the manifest is always up to date.

## Phases loaded one at a time

| Phase | File to read | Stop point |
| :--- | :--- | :--- |
| Phase 1 | `references/phase-1-plan.md` | Yes, wait for user approval |
| Phase 2 | `references/phase-2-build.md` | No, move on to Phase 3 |
| Phase 3 | `references/phase-3-verify.md` | Yes, present verified result |
```

## Step 4. Try feature-slice on a real task in demo-app

Open a **new chat** with `agentic` as your active workspace and send this request.

> Use `lab/skills/feature-slice` to add a `POST /api/tasks` endpoint in `demo-app/server.js` that lets us create a new task with `title` and returns `201 Created`, plus `400` if `title` is missing.

You do not even need to mention `demo-app.manifest.json` in the message. The agent reads `SKILL.md`, finds the manifest you created in Lab 5, and loads *only* `phase-1-plan.md` before stopping to wait for you.

![Phase 1 plan from feature-slice where the agent reads the manifest and stops before writing code](/images/feature-slice-phase-1.jpg)

Watch what happens when you reply *go ahead* (or tweak the plan first if you want something different).

1. The agent did not touch a single code file before you gave the green light.
2. In Phase 2 it implements only `POST /api/tasks` and adds tests in `demo-app/test.mjs`.
3. In Phase 3 it sees in the manifest that `"test": "npm test"` is the only active command, runs it automatically and confirms everything passes.

But do green tests mean the endpoint actually holds up to real users? In the next lesson we test the server by hand and uncover a classic blind spot.
