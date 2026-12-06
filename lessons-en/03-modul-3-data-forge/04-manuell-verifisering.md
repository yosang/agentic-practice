---
title: "Manual verification"
description: "Why green agent tests are not enough, how to test the endpoint yourself in Postman, and when an agent skips Phase 1."
order: 4
duration: "15 min"
kind: "lab"
---

## Why green tests are not the whole story

After Lab 6, `npm test` comes back green. There is still one important limit you always need to remember when an AI agent writes both the code and the tests. The agent only tests what you asked for in the prompt, never what you forgot to mention.

That is why you always wrap up a new feature by using the app yourself like a human.

## Step 1. Test the running server in Postman

Start `demo-app` locally.

```bash
cd demo-app
npm start
```

Open Postman (or another API client like Thunder Client or Bruno) and run three concrete calls against `http://localhost:4000/api/tasks`.

<details>
  <summary>Do not have Postman installed? Run the three tests straight in a new terminal</summary>
  <p>Use <code>curl.exe</code> instead of <code>curl</code> if you are in Windows PowerShell.</p>
  <pre><code># 1. Typo in the key (should return 400 Bad Request)
curl -i -X POST http://localhost:4000/api/tasks -H "Content-Type: application/json" -d "{\"tile\":\"my new task\"}"

# 2. Valid task (should return 201 Created)
curl -i -X POST http://localhost:4000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"my new task\"}"

# 3. Run call number 2 one more time and fetch the list
curl http://localhost:4000/api/tasks</code></pre>
</details>

1. Send a deliberate typo in the key (`tile` instead of `title`) as a `POST` request.

```json
{
  "tile": "my new task"
}
```

The server should reject the request with `400 Bad Request`.

2. Send a valid `POST` request with the right field.

```json
{
  "title": "my new task"
}
```

The server should reply `201 Created` with the new task.

3. Send the exact same `POST` request one more time, then fetch the list with `GET http://localhost:4000/api/tasks`.

Now you spot something the automated tests never caught. The server lets you create multiple tasks with the exact same title.

## Step 2. What happens when you ask the agent to fix an edge case

Now ask the agent in the **same chat** to prevent duplicate task titles. Something very instructive happens here.

The agent will often skip right past a new Phase 1 plan, add `409 Conflict` in `server.js`, add a new test in `test.mjs` and run `npm test`.

![The agent adds a duplicate check with 409 Conflict and a test without a new Phase 1 approval](/images/feature-slice-followup.jpg)

There are two concrete reasons why the agent skipped Phase 1 here.

First, you were in the same conversation where Phase 1 had already been approved for `POST /api/tasks`. The model treated a 20 line duplicate check as a small tweak to the task you were already working on, not a brand new feature.

Second, the line `STOP and wait for the user to approve the plan` inside `phase-1-plan.md` is still just soft text. The model almost always obeys it when you start a new task and point to the skill, but often takes shortcuts on follow up prompts later in the same chat. That is exactly why **Module 4 (Lab 7)** introduces a mechanical phase check backed by a state file on disk.

## The rule of thumb experienced developers use

Having the agent skip a heavy planning round for a 20 line fix with a new test is not necessarily wrong in day to day work. What matters is knowing when to require full phase control and when to let it run.

| Situation | Recommended approach |
| :--- | :--- |
| New feature, new endpoint or change across several files | Start a brand new chat (keeps the context window under 30 percent) and invoke `feature-slice` so Phase 1 always stops for approval |
| Small edge case or tweak to the feature you just built | Totally fine for the agent to fix it directly and run `npm test` in the same chat, as long as `proof-verify` checks the full diff before commit |

Stop the server with `Ctrl + C` (and return to the root folder with `cd ..` if you are inside `demo-app/`) once you have confirmed that duplicates now return `409 Conflict`.
