---
title: "Lab 10. Code map and handover"
description: "Add a tripwire in AGENTS.md, build the architecture-trail skill, and verify that it stays quiet on small edits while updating the fuse box on architecture changes."
order: 2
duration: "25 min"
kind: "lab"
---

## Keep your overview alive without extra paperwork

In this final lab, you will build the loop from the previous lesson inside `demo-app/` and test that it only triggers when the architecture itself changes.

1. The skill `.agents/skills/architecture-trail/SKILL.md` that updates `docs/README.md` and `developerlog.md`.
2. A short three line tripwire in `demo-app/AGENTS.md` (from Lab 8).
3. Two tests back to back (first an ordinary text change that should leave the docs untouched, and then a real storage change that should update the fuse box).

> **Switch workspace before you start.** Open **`demo-app/` as its own workspace** in your editor (switch back from `agentic` after GitHub Actions in Lab 9) so both `AGENTS.md` and `.agents/` load automatically.

## Step 1. Create the skill folder

Run the command for your operating system in the terminal inside `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/architecture-trail
```

```bash
# Mac and Linux
mkdir -p .agents/skills/architecture-trail
```

## Step 2. Write the architecture-trail skill

Create `.agents/skills/architecture-trail/SKILL.md` inside `demo-app/` and paste the content below.

```markdown
---
name: architecture-trail
description: >-
  Updates the passive project overview in docs/README.md (Ctrl+F code map) and
  developerlog.md (compact ADR table). Trigger ONLY when a change touches
  security, authentication, data model, storage, or new core structure.
  Never run for regular UI tweaks, copy fixes, or small bug fixes.
---

# architecture-trail

Keeps the circuit directory of the project up to date so a developer can quickly
take over the code by hand later, without stuffing long documentation into AGENTS.md.

## 1. Update the code map in docs/README.md

Create or update `docs/README.md` in the project (keep the whole file under 50
lines) with a table called `## Where in the code do I change X?` with three columns
(`Area`, `File`, `Key functions and search terms (Ctrl+F)`).

## 2. Add a row to developerlog.md

Create or update the table `## Key architecture decisions` in
`developerlog.md` at the project root with three columns (`#`, `Area`, `Decision
and rationale`).

Write at most 2 to 3 sentences in the row answering three things.
1. Why this solution was chosen.
2. Which key files own the logic.
3. What trap to watch out for when editing by hand later.
```

> **Tip.** Since `SKILL.md` contains no project names or hardcoded paths, you can also copy the `architecture-trail` folder straight over to `../lab/skills/` or your own global skills library afterwards without changing a single line.

## Step 3. Add the tripwire to AGENTS.md

Open `AGENTS.md` inside `demo-app/` (which you created in Lab 8), and add this short block at the bottom.

```markdown
## Architecture trail and documentation

- The code map and ADR live in `docs/README.md` and `developerlog.md` (read only when needed).
- Regular features, text edits, and small bug fixes must NOT be documented.
- If a change touches security, authentication, data model, storage, or core structure, run `.agents/skills/architecture-trail/SKILL.md` before finishing.
```

## Step 4. Test that the tripwire stays quiet on everyday edits

Start a new chat with **`demo-app/` as your active workspace** and ask for an ordinary text edit.

> Change the `<h1>` heading in `public/index.html` to `Today's tasks`.

Check your file explorer afterwards. The agent should only have edited `public/index.html` (and possibly run `copy-guard`), without creating either `docs/` or `developerlog.md`. The tripwire added zero extra noise to a small everyday task.

## Step 5. Test that the fuse box updates on an architecture change

Start a new chat (still with `demo-app/` as the workspace) and ask for a change that actually swaps how the app stores data.

> Replace the in memory `tasks` array in `server.js` so tasks are read from and saved to a local file `data/tasks.json` (create the file with the starter tasks if it is missing), and make sure `npm test` still passes.

Because the storage model changed, the tripwire in `AGENTS.md` kicks in. Check your project folder once the agent finishes.

1. `docs/README.md` has been created with the *Where in the code do I change X?* table and exact function names to look up with `Ctrl+F`.
2. `developerlog.md` now has row `#1` explaining why local JSON storage was chosen and what to watch out for when writing to disk during tests.
3. If you left the `Stop` hook from Lab 8 turned on, it also checked automatically that both new documentation files are free of em dashes, middots, and colons in headings before letting the agent wrap up.

> **Note.** You might not see `data/tasks.json` in the folder until you start the server yourself, because well written tests use a temporary test file that gets cleaned up after the run. Run `npm start`, open `http://localhost:4000`, check off or add a task, and see that `data/tasks.json` now sits on disk and remembers everything even if you stop and restart the server!

## Step 6. Take back the keyboard in 20 seconds

Before wrapping up the final lab, feel how this works when you return to the project three weeks later and want to write code yourself.

1. Open `docs/README.md`, find the storage function name in the table, and use `Ctrl+F` inside `server.js` to jump straight to the right line in five seconds.
2. Next, start a **brand new, empty chat** in `demo-app/` and send this message.

> Read `docs/README.md` and `developerlog.md` and give me a short five point technical briefing on how storage and security fit together before I keep coding on my own.

Look at the reply you get back. In a few seconds you have a full picture of the files, how responsibilities are split, and the traps in the codebase without the agent having to read through the entire project. That is what it feels like to keep ownership of your own code.

Finally, commit your finished setup in Git (run from `demo-app/`) so your working directory is completely clean before the wrap up and any projects you build next.

```bash
git add .
git commit -m "Complete Module 5 code map and storage in demo-app"
```
