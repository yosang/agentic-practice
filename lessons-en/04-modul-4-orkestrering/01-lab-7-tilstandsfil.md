---
title: "Lab 7. State file and phase gate"
description: "Build a mechanical phase gate with a state file (verify-phase.mjs) in demo-app, and connect feature-slice with proof-verify in one continuous chain."
order: 1
duration: "25 min"
kind: "lab"
---

## Why a mechanical phase gate beats good intentions

Remember what happened in *Manual verification* in Module 3 when you asked for a duplicate check in the same chat? The agent jumped straight past Phase 1 because the line `STOP and wait for approval` was just soft text. The same thing easily happens when you work on a bigger task over several days, throw away a long chat, and open a new conversation to pick up where you left off.

In **Data Forge**, this is solved with a simple JSON file under `.build-state/` and a small check script that refuses to let Phase 2 start until Phase 1 is recorded as approved on disk. Because `feature-slice` and `proof-verify` are already sitting in `demo-app/.agents/skills/` from Module 3, we will build this phase gate (`verify-phase.mjs`) right inside `demo-app/`.

> **Active workspace.** Keep **`demo-app/` open as its own workspace** from the end of Module 3 (open `demo-app/` with `File` and `Open Folder` if you are not already there).

## Step 1. Create the scripts folder and .build-state

Run the command for your operating system in the terminal inside `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/feature-slice/scripts, .build-state
```

```bash
# Mac and Linux
mkdir -p .agents/skills/feature-slice/scripts .build-state
```

## Step 2. Write the verify-phase.mjs script

Create `.agents/skills/feature-slice/scripts/verify-phase.mjs` inside `demo-app/` and paste the code below.

```javascript
import fs from "node:fs";
import path from "node:path";

/**
 * Phase gate for feature-slice. Checks that the previous phase is recorded as
 * completed on disk before the next phase is allowed to start.
 * Exit codes: 0 = green light, 1 = blocked by missing state, 2 = invalid arguments.
 */
const buildId = process.argv[2];
const nextPhase = Number(process.argv[3]);

// Phase 1 has no prerequisites, so the check applies from Phase 2 and up
if (!buildId || !Number.isInteger(nextPhase) || nextPhase < 2) {
    console.error("Usage: node verify-phase.mjs <build-id> <phase-number-from-2>");
    process.exit(2);
}

// Read the state file from disk and confirm the previous phase is done
const statePath = path.resolve(".build-state", `${buildId}.json`);

if (!fs.existsSync(statePath)) {
    console.error(`STOP. No state file found for "${buildId}". Run Phase 1 first.`);
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const requiredPhase = nextPhase - 1;
const completed = Array.isArray(state.completedPhases) ? state.completedPhases : [];

if (!completed.includes(requiredPhase)) {
    console.error(
        `STOP. Cannot start Phase ${nextPhase} because Phase ${requiredPhase} is not marked as completed in ${statePath}.`
    );
    process.exit(1);
}

console.log(`PASS. Ready for Phase ${nextPhase} on "${buildId}".`);
process.exit(0);
```

## Step 3. Test both a red and a green phase gate

First, try starting Phase 2 before any state file exists on disk.

```bash
node .agents/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

The script refuses and exits with code `1`.

```text
STOP. No state file found for "add-task-api". Run Phase 1 first.
```

Now create `.build-state/add-task-api.json` inside `demo-app/` to simulate an approved Phase 1.

```json
{
  "buildId": "add-task-api",
  "project": "demo-app",
  "completedPhases": [1],
  "approvedPlan": "Add POST /api/tasks in server.js and tests in test.mjs."
}
```

Run the command again.

```bash
node .agents/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Now the terminal gives you a green light.

```text
PASS. Ready for Phase 2 on "add-task-api".
```

Normally you do *not* write these files by hand. When an agent works through `feature-slice`, it creates and updates the state file itself after each approved phase, and runs `verify-phase.mjs` before the next phase is allowed to start. Delete the simulated test file `.build-state/add-task-api.json` now so the folder is clean before the next step.

## Step 4. Wire the state file and proof-verify into feature-slice

Add these short items to the three phase files under `.agents/skills/feature-slice/references/` inside `demo-app/`.

1. At the bottom of `phase-1-plan.md` (after item 4).

```markdown
5. Once the user has approved the plan, create `.build-state/<build-id>.json`
   with `"completedPhases": [1]` and a short summary in `"approvedPlan"`.
```

2. At the top and bottom of `phase-2-build.md`.

```markdown
0. Run `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 2`
   before editing any code. Stop immediately if the script returns an error.
```

```markdown
6. Update `.build-state/<build-id>.json` to `"completedPhases": [1, 2]`
   before moving on to Phase 3.
```

3. At the top and bottom of `phase-3-verify.md` (where item 5 also connects `feature-slice` with `proof-verify` from Module 2).

```markdown
0. Run `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 3`
   before starting verification.
```

```markdown
5. Once all tests in the manifest have passed, run `.agents/skills/proof-verify/SKILL.md`
   (`prepare-diff.mjs`) and complete an independent review before suggesting a commit.
```

With those lines in place, you have linked planning, mechanical phase gating, focused building, formatting, automated tests, and independent review into one continuous chain.

## Step 5. Test the full chain end to end in demo-app

Start a **brand new chat** with `demo-app/` as the active workspace and send this user request, without mentioning `GET /api/tasks`, the state file, `verify-phase.mjs`, or phases.

> Add the ability to filter tasks by all, active, and completed.

Notice what happens when you ask from the **user perspective** rather than narrowly at the API level. In Phase 1, the plan covers `server.js`, filter buttons in `public/index.html`, and tests in `test.mjs`, and stops before a single line of code gets written. If you had only asked for a query parameter on `GET /api/tasks`, `feature-slice` would have stuck strictly to the plan and left `public/index.html` untouched.

![Phase 1 plan from the user perspective includes server.js, index.html, and test.mjs](/images/lab-7-challenge-plan.jpg)

Approve the plan, and watch every step kick in one after another through the state file in `.build-state/`, `verify-phase.mjs`, `npm run format`, `npm test`, and the independent `proof-verify` check.

![The full chain completed with state file, tests, UI update, and independent review](/images/lab-7-challenge-done.jpg)

Take a look inside `.build-state/`. You will find the JSON trail the agent created and updated to `"completedPhases": [1, 2, 3]` on its own. On a busy study day, you can approve Phase 1 before lunch, close the editor, and pick it up in a fresh chat in the evening without explaining the background all over again. The `.build-state/` folder is already in `.gitignore` so temporary state stays out of Git.

## What is the point of all this setup

In a small practice app, it is completely normal to feel like the guardrails take a bit of time to set up the first time around. You feel the payoff the moment a codebase grows over several weeks, because the finished folders in `.agents/skills/` copy straight into your next project and catch silent bugs in half a minute instead of a whole evening of debugging before a deadline.

> **Before moving to Lab 8.** Keep **`demo-app/` open as your active workspace** in the editor so we can add project rules (`AGENTS.md`) and a local `Stop` hook directly inside `demo-app/`.
