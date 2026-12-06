---
title: "Proof Agent under the hood"
description: "Why an agent should never approve its own work, and how an independent reviewer agent catches logic and security bugs that plain scripts miss."
order: 2
duration: "10 min"
kind: "fagstoff"
---

## Where plain scripts stop, and self checking breaks down

In Lab 3 you saw how accurate a small Node script is on fixed patterns like dashes and colons. A plain script cannot understand business logic or security, though. It cannot tell the difference between a safe API route and a route where the access check was removed by mistake.

At the same time, asking the *same* AI agent that wrote the code to double check itself does not work well. If the agent just wrote 80 lines of code and you ask in the next message whether everything is safe and correct, it almost always says yes. The whole chat history is full of the agent's own arguments for why its solution was good, so it ends up reviewing its own explanation instead of the actual code.

The **Proof Agent** pattern (created by Andrea Griffiths at GitHub) solves this with one simple rule. The agent doing the work and the agent reviewing the work should always be two completely separate sessions.

## The three parts of Proof Agent

To keep independent review fast enough for daily work, the setup stays down to three small building blocks.

1. **A small rule file per project** (for example `proof.json`, or `proof.yaml` in larger setups) that decides when the review should kick in. Typical thresholds are three or more changed files, or any change in sensitive paths like `server.js`, `auth`, `.env` or `Dockerfile`.
2. **A script that pulls raw `git diff` straight from disk** and builds a neutral review packet. The packet holds *only* changed file names, the project's critical rules and the diff itself. The worker agent's summary and explanations never make it in.
3. **A fresh reviewer agent** (a separate subagent or a brand new chat with no history) that only sees the original request and the review packet, and must reply with one of three fixed verdicts.

## The three valid verdicts

| Verdict | What it means | Next step |
| :--- | :--- | :--- |
| `PASS` | Every requirement in the request and rule file is met and proven with exact lines from the diff | Safe to commit |
| `FAIL` | At least one bug, security gap or unwanted side effect was found, listed with file name, line and concrete impact | Fixed by the worker agent and reviewed again (max three attempts) |
| `PARTIAL` | The code looks right statically in the diff, but live tests, database or network calls were not verified | The developer gets an honest list of what was not tested and makes the call |

After a while working with my own agents and tight guardrails against sloppy mistakes, I noticed a new pattern. No matter how many times I asked an agent to look for bugs or security holes, it always found something that supposedly needed fixing, even in completely clean code. Language models have a strong urge to be helpful and find *something* when asked to hunt for problems, so the reviewer agent needs a clear instruction that `PASS` with zero findings is a completely valid answer.

## A concrete example in demo-app

Open `demo-app/server.js` and look at the `/api/admin/export` route around lines 22 to 33. It checks the `x-admin-token` header against `process.env.ADMIN_TOKEN` and returns `401` if the header is missing or does not match.

If a worker agent cleans up `server.js` and accidentally comments out `return` after `401` or drops the whole token check, the server still starts with no errors. An independent reviewer agent that only reads raw `git diff` against the security rules in `proof.json` will flag this as `FAIL` with the exact line number before the code ever reaches GitHub.

In the next lab you will build your own reusable `proof-verify` skill and test this exact security hole hands on.
