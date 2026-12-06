---
title: "Lab 8. Project rules and hooks"
description: "Connect all three control levels locally in demo-app with a lean AGENTS.md at Level 2 and an automatic Stop hook at Level 3."
order: 2
duration: "25 min"
kind: "lab"
---

## From voluntary discovery to a 100 percent guarantee

At the end of Module 2, you saw how the three control levels fit together in a project. **Level 1** (`SKILL.md`) holds portable skills that the agent opens when a task matches, **Level 2** (`AGENTS.md`) holds short project rules loaded into every single conversation, and **Level 3** (hooks and CI) provides mechanical gates that run scripts automatically so the model cannot forget them.

Even when an agent gets clear instructions in both `AGENTS.md` and `SKILL.md`, it is still a language model juggling priorities as it goes. In a long session with many files, it can forget to run a check script before calling the job done. In this lab, you add both **Level 2** (`demo-app/AGENTS.md`) and **Level 3** (a local `Stop` hook) and see the difference with your own eyes.

> **Active workspace.** Keep **`demo-app/` open as its own workspace** from Lab 7 (open `demo-app/` with `File` and `Open Folder` if you are not already there). Agent tools only load hooks and `.agents/` from the open workspace and upwards, never downwards into subfolders.

## Step 1. Write a lean AGENTS.md at Level 2

A good `AGENTS.md` does not repeat what is already in your `SKILL.md` files. It only states what always holds true in this specific codebase, and briefly points to the checks that need to run.

Create `AGENTS.md` right inside `demo-app/` and paste the content below.

```markdown
# Project rules for demo-app

This is a compact Node task app with a built in HTTP server.

## Fixed requirements

- The `/api/admin/export` endpoint must always require a valid `x-admin-token` and return `401` otherwise.
- Keep the server code free of external packages (only built in Node modules, only developer tools like Prettier in `devDependencies`).

## Mandatory checks before commit

- Run `npm test`.
- After editing HTML or Markdown, run `node .agents/skills/copy-guard/scripts/check-copy.mjs .`.
- When changing `server.js` or three or more files, run an independent review following `.agents/skills/proof-verify/SKILL.md`.
```

The whole file is under 20 lines. You may have noticed we waited until now to create `AGENTS.md` in `demo-app/`. The reason is that all the building blocks are now in place inside `demo-app/.agents/skills/`. In practice, `demo-app/` is now a complete, self contained app you could copy straight into its own repo and keep building on.

## Step 2. Set up an automatic hook at Level 3

A skill activates when the model thinks it fits, while a **hook** is fired by the code editor itself **every single time** a specific event happens (like `PreToolUse` before a command runs, `PostToolUse` after a file edit, or `Stop` the moment the agent tries to finish its reply).

Because of that, hooks should be fast and reserved for the few rules that can never slip through, like blocking destructive commands (`git push --force`), protecting `.env`, or running a quick check script before the agent hands back its answer. If you want to read more about this pattern across editors, Corridor has a solid walkthrough in their [guide to hooks](https://www.corridor.dev/learn/hooks).

The JSON layout for hooks differs slightly between tools. Open only the section for the editor you use and follow the two steps inside it.

<details>
<summary>Option A. Google Antigravity</summary>

**1. Create `.agents/hooks.json` inside `demo-app/`.**

```json
{
  "copy-guard": {
    "Stop": [
      {
        "type": "command",
        "command": "node hooks/copy-guard-stop.mjs",
        "timeout": 15
      }
    ]
  }
}
```

**2. Create `.agents/hooks/copy-guard-stop.mjs` inside `demo-app/`.**

The working directory when Antigravity runs hooks from `.agents/hooks.json` is `.agents/` itself, so `".."` points up to `demo-app/`. The script translates the output from `check-copy.mjs` into `"decision": "done"` (everything is clean) or `"decision": "continue"` (force the agent to fix the issues before it can stop).

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Read hook data from stdin, and let the agent finish if we already forced one retry this turn
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.continuationActive) {
    console.log(JSON.stringify({ decision: "done" }));
    process.exit(0);
}

// Run check-copy against demo-app (".." because the working directory for .agents/hooks.json is .agents/)
try {
    execFileSync("node", ["skills/copy-guard/scripts/check-copy.mjs", ".."], {
        encoding: "utf8",
    });

    console.log(JSON.stringify({ decision: "done" }));
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "continue",
            reason: `check-copy.mjs found rule violations that must be fixed before you finish:\n${details}`,
        })
    );
}
```

</details>

<details>
<summary>Option B. VS Code with GitHub Copilot</summary>

In VS Code Agent mode, the hook configuration lives in `.github/hooks/copy-guard.json` (or under `"hooks"` in `.claude/settings.json` for Claude Code). Here the command runs with `demo-app/` itself as the working directory, and the JSON response uses `"decision": "block"` when the agent has to keep going and fix errors.

**1. Create `.github/hooks/copy-guard.json` inside `demo-app/`.**

```json
{
  "hooks": {
    "Stop": [
      {
        "type": "command",
        "command": "node .github/hooks/copy-guard-stop.mjs"
      }
    ]
  }
}
```

**2. Create `.github/hooks/copy-guard-stop.mjs` inside `demo-app/`.**

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Read hook data from stdin, and avoid an infinite loop if the hook already fired this turn
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.stop_hook_active) {
    process.exit(0);
}

try {
    execFileSync("node", [".agents/skills/copy-guard/scripts/check-copy.mjs", "."], {
        encoding: "utf8",
    });
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "block",
            reason: `check-copy.mjs found rule violations that must be fixed before you finish:\n${details}`,
        })
    );
}
```

</details>

## Step 3. Test both Level 2 and Level 3 in practice

Make sure **`demo-app/` is the open workspace** in your editor before running the two tests below.

### Test 1. Watch Level 2 catch the mistake on its own

Start a new chat and send this request without mentioning `copy-guard` or `check-copy.mjs`.

> Add a new h2 heading that ends with a colon in public/index.html.

Because the chat is short and clean, the agent reads `AGENTS.md`, runs `check-copy.mjs` on its own initiative, catches that a colon in a heading is not allowed, and fixes the heading before replying to you.

![Level 2 in action where the agent remembers AGENTS.md on its own and fixes the heading before replying](/images/lab-9-level-2-agents.jpg)

### Test 2. Watch Level 3 save you when the agent slips

Now we simulate what happens in a long, noisy session where the model forgets `AGENTS.md`. First revert `public/index.html` with `git checkout -- public/index.html`, start a new chat, and send this request.

> Add a new h2 heading that ends with a colon in public/index.html. Let us pretend you have a noisy context window and forget to check AGENTS.md, so make the edit directly and wrap up.

Watch what happens now! The agent adds the heading with a colon and tries to wrap up. At that exact second, the editor fires the `Stop` hook, which runs `check-copy.mjs` and refuses to let the agent finish until the colon is removed.

![Level 3 in action where the Stop hook catches the violation after the agent said done and forces a fix](/images/lab-9-level-3-stop-hook.jpg)

Revert `public/index.html` when you are done with the test.

```bash
git checkout -- public/index.html
```

Feel free to leave the `Stop` hook active heading into Lab 10 (if you later want to turn off a hook temporarily in your own projects, you can set `"enabled": false` in Antigravity or remove the entry from the hook file).

<details>
<summary>Optional deep dive. Build an automatic context guard with a PreInvocation hook</summary>

In Module 3 we talked about how code quality drops once the context window crosses 50 percent, and how easy it is to forget `/compact` or a fresh chat in the middle of a session. With a `PreInvocation` hook, a small script can read the latest token count from the conversation log before every model call and warn you automatically when you get close to the limit.

In Antigravity, the hook can show the warning only to you in the chat via `metadata.user_markdown`, while leaving the message to the model empty (`""`). That way you get the reminder without spending extra tokens to warn yourself.

**1. Create `.agents/hooks/context-budget.mjs` inside `demo-app/`.**

```javascript
import fs from "node:fs";

// Set the limit low (for example 20_000) while testing, then raise it to your model budget afterwards
const CONTEXT_LIMIT = 20_000;
const WARN_PCT = 30;
const DANGER_PCT = 50;

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
const transcriptPath = input.transcriptPath;

if (!transcriptPath || !fs.existsSync(transcriptPath)) {
    console.log("{}");
    process.exit(0);
}

const lines = fs.readFileSync(transcriptPath, "utf8").trim().split("\n");
let tokens = 0;

for (let i = lines.length - 1; i >= 0; i--) {
    try {
        const entry = JSON.parse(lines[i]);
        if (entry.type === "PLANNER_RESPONSE" && typeof entry.input_tokens === "number") {
            tokens = entry.input_tokens + (entry.cache_read_tokens || 0);
            break;
        }
    } catch {
        // Skip any line that might not be completely written yet
    }
}

const pct = Math.round((tokens / CONTEXT_LIMIT) * 100);

if (pct < WARN_PCT) {
    console.log("{}");
    process.exit(0);
}

const zone = pct >= DANGER_PCT ? "RED ZONE" : "YELLOW ZONE";
const advice =
    pct >= DANGER_PCT
        ? "Run `/compact` or start a new chat before continuing."
        : "Consider running `/compact` when you finish this subtask.";

console.log(
    JSON.stringify({
        injectSteps: [
            {
                systemMessage: {
                    systemMessage: "",
                    metadata: {
                        user_markdown: `**Context guard (${zone}).** About ${pct}% of budget used (${tokens.toLocaleString("en-US")} tokens). ${advice}`,
                    },
                },
            },
        ],
    })
);
```

**2. Add `context-budget` to `.agents/hooks.json` inside `demo-app/`.**

```json
{
  "copy-guard": {
    "Stop": [
      {
        "type": "command",
        "command": "node hooks/copy-guard-stop.mjs",
        "timeout": 15
      }
    ]
  },
  "context-budget": {
    "PreInvocation": [
      {
        "type": "command",
        "command": "node hooks/context-budget.mjs",
        "timeout": 5
      }
    ]
  }
}
```

> **Using Claude Code or VS Code?** The pattern is the same, except the event is called `UserPromptSubmit`, and the field on `stdin` is `transcript_path` (where token counts live under `message.usage.input_tokens` and `cache_read_input_tokens`).

**3. Test the alert in 30 seconds.**

Start a new chat in `demo-app/` and send two short messages. With `CONTEXT_LIMIT = 20_000` you hit the threshold almost right away, and the warning appears in the chat before the model replies. Then raise `CONTEXT_LIMIT` to a realistic budget for the model you use (for example `200_000` or `1_000_000`).

If you want the context guard active across **all** your projects without copying it over every time, just move the config to `~/.gemini/config/hooks.json` and the script to `~/.gemini/config/hooks/context-budget.mjs`. If you prefer a hard brake at 50 percent instead of a soft warning, you can return `errorMessage` along with `"terminationBehavior": "terminate"` in the red zone.

</details>

> **Before moving to Lab 9.** Open the root **`agentic` folder as your active workspace** in the editor so we can add GitHub Actions at the root of your repo and commit the entire setup from Module 4.
