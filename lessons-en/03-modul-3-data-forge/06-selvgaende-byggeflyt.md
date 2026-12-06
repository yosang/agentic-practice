---
title: "Self running build flow in demo-app"
description: "Move project-init and feature-slice into demo-app/.agents/skills/, watch all skills work together automatically, and save a clean baseline before Module 4."
order: 6
duration: "15 min"
kind: "lab"
---

## From manual references to a self running build flow

So far in Module 3 you explicitly asked the agent to use `lab/skills/feature-slice` while we built and tuned the skills. Now we do the same thing we did at the end of Module 2 and place both `project-init` and `feature-slice` inside `demo-app/.agents/skills/`.

## Step 1. Copy project-init and feature-slice into demo-app

> **Active workspace.** Make sure you have the root folder **`agentic` as your active workspace** (and that your terminal is in the root folder `agentic`) before running the commands below.

Pick the commands for your operating system.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force demo-app/.agents/skills
Copy-Item -Recurse -Force lab/skills/project-init demo-app/.agents/skills/
Copy-Item -Recurse -Force lab/skills/feature-slice demo-app/.agents/skills/
```

```bash
# Mac and Linux
mkdir -p demo-app/.agents/skills
cp -r lab/skills/project-init demo-app/.agents/skills/
cp -r lab/skills/feature-slice demo-app/.agents/skills/
```

You do not need to copy `lab/manifests/demo-app.manifest.json`. Since `feature-slice/SKILL.md` checks whether the manifest exists before starting, the agent will run `project-init` on its own the first time and create `demo-app/project.manifest.json` with local paths.

## Step 2. Update the script path in demo-app/.agents/skills/project-init/SKILL.md

Open the copy at `demo-app/.agents/skills/project-init/SKILL.md` and update item 1 so it points to the script and manifest inside `demo-app/`.

````markdown
1. Run the script against the project folder.

```bash
node .agents/skills/project-init/scripts/discover.mjs . project.manifest.json
```
````

## Step 3. Send a simple user request in a new chat

> **Switch workspace for this test.** Open **`demo-app/` as your active workspace** in the editor so every skill in `demo-app/.agents/skills/` is discovered automatically.

Start a **brand new chat** and send just this short sentence, without mentioning `feature-slice`, `project-init`, manifest, phases, Prettier or tests.

> Add the ability to mark a task as done.

Watch how the skills you built kick in one after another.

1. The agent discovers `.agents/skills/feature-slice/SKILL.md` because you asked for a new feature.
2. It notices `project.manifest.json` is missing in `demo-app/`, runs `project-init` (`discover.mjs`) on its own and picks up both `npm run format` and `npm test`.
3. It loads only `references/phase-1-plan.md`, proposes a short plan (for example `PATCH /api/tasks/:id` plus an update to `public/index.html`) and stops before touching any files.
4. After approval it builds the feature and tests in Phase 2, then runs `npm run format` and `npm test` in Phase 3.
5. Since critical `server.js` was modified, it can even pull in `proof-verify` from Module 2 automatically before reporting back with `### PASS`.

![The agent builds the feature, runs tests and launches an independent Proof Agent automatically all the way to PASS](/images/feature-slice-auto-proof.jpg)

Notice one neat detail in the screenshot above. When this screenshot was taken, an old bug from Module 2 was still sitting in `server.js` (the commented out `// return;` line after `401` in `/api/admin/export`). Without anyone asking, the tests and security rules in `proof.json` caught the bug and got it fixed before the reviewer agent gave the green light. That is what it feels like when your safety net actually works for you.

## Step 4. Test the finished feature in the browser and commit the milestone

Start the server in a terminal inside `demo-app/` and open `http://localhost:4000` in your browser.

```bash
npm start
```

> **Important.** Do not open `public/index.html` with Live Server in your editor. Live Server only serves static files on another port without a backend, so `fetch("/api/tasks")` fails and the list stays empty. Always run `npm start` so `server.js` serves both the HTML file and the API endpoints on `http://localhost:4000`.

Click a task in the browser to mark it as done, then refresh the page (`F5`) to confirm the change stayed in server memory. Stop the server with `Ctrl + C`.

### Save the milestone in Git before Module 4

Commit your changes straight from the terminal inside `demo-app/`. That puts Prettier, the new endpoints and `.agents/skills/` safely in your own fork before Module 4.

```bash
git add .
git commit -m "Complete Module 3 setup and features in demo-app"
```

## What can still slip before Module 4

You saw the full payoff in Step 3. One short sentence in a fresh chat triggered manifest refresh (`project-init`), a short plan with a stop point (`feature-slice`), implementation, Prettier, tests and independent review (`proof-verify`) without you writing a long prompt.

So far, though, both the phase order and running the checks still rely on the agent following instructions voluntarily. When the context window heats up or work stretches across multiple sessions, the model can skip steps even when the text says stop. In Module 4 we lock the whole chain down mechanically with a state file, local hooks and GitHub Actions.

> **Before moving to Module 4.** Keep **`demo-app/` open as your active workspace** in the editor. We keep building directly inside `demo-app/` through both Lab 7 and Lab 8.
