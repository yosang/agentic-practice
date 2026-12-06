---
title: "Formatting with Prettier"
description: "Wire Prettier in as a dev tool in the manifest and Phase 3 of feature-slice, and test the difference by building a new DELETE endpoint in a fresh chat."
order: 5
duration: "20 min"
kind: "lab"
---

## Stop formatting AI written code by hand

Once a `feature-slice` finishes, you always go in and read the code with your own eyes. You will quickly notice that language models often output cramped code with uneven indentation and missing blank lines between logical blocks.

Do not spend valuable space in `AGENTS.md` or `SKILL.md` nagging about spaces and semicolons. Indentation is mechanical precision that belongs in a dedicated tool. Here we add **Prettier** as a pure dev tool (`devDependency`, so the server itself still runs with zero external packages), wire it into the manifest and Phase 3 of `feature-slice`, and see the difference on a new feature.

> **Active workspace.** Keep working from the root folder `agentic`.

## Step 1. Install Prettier as a dev tool in demo-app

Run these two commands in the terminal.

```bash
cd demo-app
npm install --save-dev prettier
```

## Step 2. Create demo-app/.prettierrc

Create `demo-app/.prettierrc` and paste the config below.

```json
{
  "tabWidth": 4,
  "semi": true,
  "singleQuote": false,
  "printWidth": 100
}
```

## Step 3. Add a format command in demo-app/package.json

Update the `scripts` block in `demo-app/package.json` so it looks like this.

```json
"scripts": {
  "start": "node server.js",
  "test": "node test.mjs",
  "format": "prettier --write ."
}
```

Test the command inside `demo-app/`, then return to the root folder.

```bash
npm run format
cd ..
```

Right away Prettier cleans up the existing files with consistent 4 space indentation in under a tenth of a second.

```text
> workshop-demo-app@1.0.0 format
> prettier --write .

.prettierrc 57ms
package-lock.json 4ms
package.json 2ms
public/index.html 64ms
README.md 47ms
server.js 57ms
test.mjs 23ms
```

## Step 4. Let project-init detect the format command

Open `lab/skills/project-init/scripts/discover.mjs` and add the `format` line under `commands`.

```javascript
    commands: {
        dev: scripts.dev ? "npm run dev" : null,
        build: scripts.build ? "npm run build" : null,
        format: scripts.format ? "npm run format" : null,
        test: scripts.test ? "npm test" : null,
        typecheck: scripts.typecheck ? "npm run typecheck" : null,
        lint: scripts.lint ? "npm run lint" : null,
    },
```

Because `feature-slice/SKILL.md` checks whether `package.json` or `discover.mjs` is newer than the manifest file, the agent will refresh `demo-app.manifest.json` on its own the next time we run it in Step 6.

## Step 5. Wire formatting into Phase 3 and structure into Phase 2

Update item 1 in `lab/skills/feature-slice/references/phase-3-verify.md` so Phase 3 always formats the code before running tests.

```markdown
1. Run all available commands from `manifest.commands` in the order `format`,
   `test`, `typecheck`, `lint`, `build`. Skip only commands that are `null`.
```

Then add a new item 5 at the bottom of `lab/skills/feature-slice/references/phase-2-build.md` for the two things Prettier *cannot* figure out on its own.

```markdown
5. Add a short JSDoc comment above new helper functions and blank lines
   between logical steps so the code is easy to scan during manual review.
```

## Step 6. Test the difference with a new DELETE endpoint

Now use both the upgraded `feature-slice` setup and the habit from the previous lesson of starting a **brand new chat** for every new feature.

Open a new chat with `agentic` as your active workspace and send this request.

> Use `lab/skills/feature-slice` to add a `DELETE /api/tasks/:id` endpoint in `demo-app/server.js` that deletes the task with the given `id` and returns `204 No Content`, plus `404` if the task does not exist.

Watch what happens this round compared to Lab 6.

1. The agent sees that `demo-app.manifest.json` is older than `package.json` and `discover.mjs`, and reruns `discover.mjs` so `"format": "npm run format"` shows up in the manifest before it writes the plan.

![The agent detects that the manifest is out of date, refreshes it with npm run format and stops at Phase 1](/images/manifest-auto-refresh.jpg)

2. Since you started in a fresh chat, the agent stops cleanly after Phase 1 and waits for approval.
3. After approval it builds `DELETE /api/tasks/:id` with breathing room and comments between steps, and runs both `npm run format` and `npm test` in Phase 3.

Open `demo-app/server.js` afterward. The code is formatted, readable and tested without you spending a single second on indentation. In the final lesson of Module 3 we move `project-init` and `feature-slice` into `demo-app/.agents/skills/` so this entire build flow happens on its own.
