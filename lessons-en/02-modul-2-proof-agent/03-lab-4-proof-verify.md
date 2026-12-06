---
title: "Lab 4. Build your own Proof Agent"
description: "Write a script that packs raw git diff and project rules into a neutral review packet, and watch an independent reviewer agent catch a security hole in demo-app."
order: 3
duration: "45 min"
kind: "lab"
---

## Keep process and project data separate

In this lab you will build the `proof-verify` skill inside `lab/`. We split the setup into three files so the skill itself does not mention `demo-app` anywhere, meaning you can reuse it on any future project just by swapping out a small JSON file.

1. `lab/manifests/demo-app.proof.json` which holds thresholds and security rules for `demo-app`.
2. `lab/skills/proof-verify/scripts/prepare-diff.mjs` which pulls raw `git diff` and puts together a ready review packet.
3. `lab/skills/proof-verify/SKILL.md` with the fixed instructions for the reviewer agent.

We use JSON for the manifest because Node reads it straight in with built in `JSON.parse()` and zero extra packages.

> **Active workspace.** Keep working from the root folder `agentic` throughout this lab.

## Step 1. Create the folders and project rule file

Run the command for your operating system from the root of `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/manifests, lab/skills/proof-verify/scripts
```

```bash
# Mac and Linux
mkdir -p lab/manifests lab/skills/proof-verify/scripts
```

Create `lab/manifests/demo-app.proof.json` and paste the content below.

```json
{
  "project": "demo-app",
  "thresholds": {
    "minFilesChanged": 3,
    "alwaysVerify": ["server.js", "auth", ".env", "Dockerfile"]
  },
  "rules": [
    "The /api/admin/export endpoint must always require x-admin-token and return 401 on a missing or invalid token.",
    "No new routes may expose environment variables or secrets in JSON responses.",
    "All existing tests in demo-app must still pass."
  ]
}
```

## Step 2. Write the script that builds the review packet

Create `lab/skills/proof-verify/scripts/prepare-diff.mjs` and paste the code below.

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const targetRepo = process.argv[2] || ".";
const configPath = process.argv[3];

/**
 * Runs a git command in the target folder and returns the text output directly.
 * execFileSync passes arguments as an array without shell parsing, so special
 * characters in file names are handled safely.
 * @param {string[]} args
 * @returns {string}
 */
function runGit(args) {
    return execFileSync("git", args, {
        cwd: path.resolve(targetRepo),
        encoding: "utf8",
    }).trim();
}

// Part 1: Ask Git which files in the target folder were changed or created, and grab the code diff
const trackedRaw = runGit(["diff", "--name-only", "."]);
const untrackedRaw = runGit(["ls-files", "--others", "--exclude-standard", "."]);
const changedFiles = [
    ...(trackedRaw ? trackedRaw.split(/\r?\n/) : []),
    ...(untrackedRaw ? untrackedRaw.split(/\r?\n/) : []),
];
const diffText = runGit(["diff", "."]);

if (changedFiles.length === 0) {
    console.log("No uncommitted changes found in the working folder.");
    process.exit(0);
}

// Part 2: Load the project's thresholds and rules from the JSON file (or fall back to simple defaults)
let config = {
    project: path.basename(path.resolve(targetRepo)),
    thresholds: { minFilesChanged: 3, alwaysVerify: [] },
    rules: [],
};

if (configPath && fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
}

// Mark verification as required when many files changed, or when a sensitive file (like server.js) was touched
const sensitiveHits = changedFiles.filter((file) =>
    config.thresholds.alwaysVerify.some((pattern) => file.includes(pattern))
);

const shouldVerify =
    changedFiles.length >= config.thresholds.minFilesChanged || sensitiveHits.length > 0;

// Part 3: Print a clean review packet with only facts, rules and raw diff (zero chat noise)
console.log("# REVIEW PACKET FOR INDEPENDENT VERIFICATION");
console.log("");
console.log(`Project: ${config.project}`);
console.log(`Changed files count: ${changedFiles.length}`);
console.log(`Critical hits: ${sensitiveHits.length > 0 ? sensitiveHits.join(", ") : "None"}`);
console.log(`Recommended review: ${shouldVerify ? "REQUIRED" : "OPTIONAL"}`);
console.log("");
console.log("## Changed files");

for (const file of changedFiles) {
    console.log(`- ${file}`);
}

if (config.rules.length > 0) {
    console.log("");
    console.log("## Rules to check");

    for (const rule of config.rules) {
        console.log(`- ${rule}`);
    }
}

console.log("");
console.log("## Actual git diff");
console.log("```diff");
console.log(diffText);
console.log("```");
```

### What this script solves

- `execFileSync("git", ["diff", "."])` and `ls-files --others` pick up both edited and newly created files inside the chosen folder, completely independent of what an agent claims it did.
- `shouldVerify` decides whether review is `REQUIRED` or `OPTIONAL` based on the thresholds in `demo-app.proof.json`.
- The output is ready to send straight to a fresh reviewer agent without bringing over a single word from the build chat.

## Step 3. Write SKILL.md for the reviewer agent

Create `lab/skills/proof-verify/SKILL.md` and paste the content below.

```markdown
---
name: proof-verify
description: >-
  Independent review of code changes following the Proof Agent pattern. Always
  use when three or more files changed, when critical files were touched, or
  when the user asks for independent verification before a commit.
---

# proof-verify

The agent that wrote the code may never approve its own work.

## Workflow

1. Run `node lab/skills/proof-verify/scripts/prepare-diff.mjs <repo> <manifest>`
   to pull raw `git diff` and the project rules.
2. Start a separate subagent with no chat history from the build (or ask the
   user to paste the review packet into a fresh chat if the tool does not
   support subagents). Pass only the original request and the review packet
   from step 1.
3. Require the reviewer agent to reply with exactly one heading at the top of
   its response (`### PASS`, `### FAIL` or `### PARTIAL`).

## Requirements for the reviewer agent

- Do not trust the worker agent's summary.
- If the code satisfies the request and rules with no real bugs, reply
  `### PASS` and stop. Do not invent theoretical problems or turn style
  preferences into `### FAIL`.
- Each finding under `### FAIL` must list file name, line from the diff and
  concrete impact.
- If the code or tests were not run, use `### PARTIAL` instead of guessing
  that everything works.
```

## Step 4. Test Proof Agent against a deliberate security bug in demo-app

Since you cloned the repo with Git and committed `index.html` in Lab 3, `git diff` will now only show new changes you make from here on. (If you ever test `prepare-diff.mjs` later in a brand new folder that has never been in Git, run `git init` and make an initial commit first.)

Open `demo-app/server.js` and introduce a silent security bug in `/api/admin/export` (around lines 25 to 29) by commenting out `return;` inside the `if (!expectedToken || token !== expectedToken)` block. Save the file **without** committing.

Run your script against `demo-app` in the terminal.

```bash
node lab/skills/proof-verify/scripts/prepare-diff.mjs demo-app lab/manifests/demo-app.proof.json
```

Look at the terminal output. Because `server.js` is in the `alwaysVerify` list, the script automatically marks `Critical hits: demo-app/server.js` and `Recommended review: REQUIRED`, followed by the rules from the JSON file and the diff itself.

Now test the actual review in your editor.

If you use **VS Code with GitHub Copilot or Cursor**, copy the entire terminal output, open a **brand new chat**, and write *Review this diff using the rules in `lab/skills/proof-verify/SKILL.md`* before pasting the review packet.

If you use **Google Antigravity**, open a new chat and ask the agent to send the review packet to an independent subagent following the rules in `lab/skills/proof-verify/SKILL.md`.

The reviewer agent should immediately reply `### FAIL`, point straight at the commented out `return;` line in `demo-app/server.js`, and explain that the server sends `401` and then keeps executing down to line 30 where it tries to send the export data anyway.

Roll back the test change once you have seen the `FAIL` verdict in action.

```bash
git checkout -- demo-app/server.js
```

## Quick check before moving on

Try a 30 second experiment to see the threshold in action. Add a harmless space or word in `demo-app/README.md`, and run `prepare-diff.mjs` again. You will see the script reply `Critical hits: None` and `Recommended review: OPTIONAL` because only one non sensitive file was touched. Roll it back with `git checkout -- demo-app/README.md`.

That way the security check never slows you down on tiny tweaks, while raising a full alarm as soon as someone touches `server.js` or edits many files at once. In the final lesson of Module 2 we move both `copy-guard` and `proof-verify` into `demo-app/.agents/skills/` so the agent runs the whole check on its own.
