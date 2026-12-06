---
title: "Set up the skills in demo-app"
description: "Move copy-guard, proof-verify and proof.json into demo-app/.agents/skills/, test self running review in demo-app, and learn the three levels of control."
order: 4
duration: "12 min"
kind: "lab"
---

## From manual terminal command to self running agent flow

In Lab 3 and Lab 4 you ran `check-copy.mjs` and `prepare-diff.mjs` yourself in the terminal to see exactly how they work. Now we use the `.agents/skills/` pattern from Module 1 to place both `copy-guard` and `proof-verify` inside `demo-app/`, so the agent finds and runs them on its own and the skills are ready for the rest of the course.

## Step 1. Copy the skills and rule file into demo-app

Run the commands for your operating system from the root folder `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force demo-app/.agents/skills
Copy-Item -Recurse -Force lab/skills/copy-guard demo-app/.agents/skills/
Copy-Item -Recurse -Force lab/skills/proof-verify demo-app/.agents/skills/
Copy-Item -Force lab/manifests/demo-app.proof.json demo-app/proof.json
```

```bash
# Mac and Linux
mkdir -p demo-app/.agents/skills
cp -r lab/skills/copy-guard demo-app/.agents/skills/
cp -r lab/skills/proof-verify demo-app/.agents/skills/
cp lab/manifests/demo-app.proof.json demo-app/proof.json
```

## Step 2. Update the script paths in the copies under demo-app

When you open `demo-app/` as its own project later, the skills should point to the scripts inside `demo-app/.agents/skills/` rather than `lab/`. Make two quick updates in the copies you just created.

1. Open `demo-app/.agents/skills/copy-guard/SKILL.md` and update the command under `## Command`.

```bash
node .agents/skills/copy-guard/scripts/check-copy.mjs <folder-or-file>
```

2. Open `demo-app/.agents/skills/proof-verify/SKILL.md` and update item 1 under `## Workflow`.

```markdown
1. Run `node .agents/skills/proof-verify/scripts/prepare-diff.mjs . proof.json`
   inside `demo-app/` to pull raw `git diff` and the project rules.
```

## Step 3. Test that the agent discovers and runs the review itself

Open `demo-app/server.js` and comment out `// return;` again inside the `if (!expectedToken || token !== expectedToken)` block on `/api/admin/export`. Save the file without committing.

> **Switch workspace for this test.** Open the **`demo-app/` folder as its own workspace** in your editor (`File` and `Open Folder` on `demo-app`), so the editor loads `.agents/skills/` automatically on startup.

Start a **new chat** and send just this one sentence, without mentioning `proof-verify`, `prepare-diff.mjs` or `proof.json`.

> Run a check before I commit.

Watch what happens. The agent discovers `.agents/skills/proof-verify/SKILL.md` on its own, runs `prepare-diff.mjs` against `git diff` and `proof.json`, launches an independent reviewer agent with no chat history (or runs the review step per the instructions in VS Code), and rejects the change with `FAIL` and the exact line number.

![The agent runs prepare-diff.mjs itself, launches an independent Proof Agent and returns FAIL on the missing return in server.js](/images/proof-agent-auto-fail.jpg)

![The reviewer agent summarizes other checks, untracked Git files and the recommended fix before commit](/images/proof-agent-auto-fail-2.png)

Roll back the test bug in `server.js` once you have confirmed the result.

```bash
git checkout -- server.js
```

## The three levels of control you choose between in projects

You have now seen automatic discovery in action for both plain text (`clean-ui` in Module 1) and script backed checks (`copy-guard` and `proof-verify` here in Module 2). The only thing you still had to remember yourself was asking for the review before committing.

For the rest of the course we distinguish between **three levels of control** based on how strictly a rule needs to be enforced.

| Control level | Where the rule lives | How it triggers | Where in the course |
| :--- | :--- | :--- | :--- |
| **Level 1. Discovery on demand** | `.agents/skills/<name>/SKILL.md` | The agent reads `description` and opens the skill when the task fits | Module 1 to Module 3 (where we are now) |
| **Level 2. Fixed project rules** | `AGENTS.md` in the project root | Loaded into every single chat in the project as standing reminders | Basics in Module 1, wired into `demo-app` in Module 4 (Lab 8) |
| **Level 3. Mechanical enforcement** | Automatic hooks and GitHub Actions | Runs scripts completely automatically on file edit, stop or `git push` | Module 4 (Lab 8 and Lab 9) |

> **Before moving to Module 3.** Open the root folder **`agentic` as your active workspace** again in the editor, so you have access to both `lab/` and `demo-app/` when we build **Data Forge** in the next module.
