---
title: "The Data Forge architecture"
description: "How to separate reusable workflow from project data, and why short phases produce far more accurate code."
order: 1
duration: "10 min"
kind: "fagstoff"
---

## A clean boundary between workflow and project data

In Module 2 you built tools that check code *after* it has been written. On larger tasks, how the agent works *while* building matters just as much, so it does not guess the wrong commands or write 400 lines of code in the wrong direction before you can tell it to stop.

In the GitHub guide, engineer Shishir Tewari shares how his team at Procore solved this with an architecture he called **Data Forge**. Even though his team built data pipelines, the same idea fits regular web projects right out of the box.

The whole setup rests on one fixed rule. None of the skills contain project names, folder names or domain words from your specific app. Everything specific to the project lives in its own manifest file on disk that the skills look up when they run.

One simple rule of thumb tells you if you drew the line in the right place. If you can hand your skill folder to a classmate working on a completely different project without editing a single line in `SKILL.md`, you nailed it.

## Four ideas that make the build flow predictable

| Idea in Data Forge | What it means in practice | What you build in Module 3 |
| :--- | :--- | :--- |
| **Scan instead of writing by hand** | A small script inspects the codebase and generates the manifest automatically instead of you writing config manually | `project-init` that reads `package.json` and the folder structure of any project |
| **Fixed commands from the manifest** | Skills never guess whether a project uses Vitest, Jest or Node's built in test runner, and instead read the source of truth from the manifest | Manifest fields `commands.test`, `commands.format` and `commands.build` |
| **Reference files on demand** | Detailed checklists live in `references/` and only open during the phase the agent is actually in | Dedicated files in `references/` for Phase 1, Phase 2 and Phase 3 |
| **Context budget** | Quality drops noticeably once the context window passes 50 percent, so larger features are split into short steps with stop points | A three phase `feature-slice` skill that requires an approved plan before any code is written |

## Why the context budget decides code quality

Experience from larger agent projects repeats across models. Between 0 and 30 percent of the context window, the model makes sharp architecture calls and sees connections clearly. Between 30 and 50 percent it writes steady code. Once the conversation crosses 50 percent, it starts forgetting earlier requirements and taking shortcuts.

Three habits keep you in the green zone without guessing.

1. **Save the plan to disk and start a new chat.** Once architecture choices are written down in a file, the next chat only reads the short plan instead of hundreds of lines of old discussion.
2. **Compact before things get tight.** Run `/compact` when a subphase is done, not after the agent has already started losing the thread.
3. **Delegate heavy searching to subagents.** When a subagent reads ten files, that reading happens in the subagent's own context window and only the summary comes back.

<details>
<summary>How to check context usage in your agent tool</summary>

The context window is a concrete number that grows with every message, file and terminal output the agent reads. Here is how to see current usage in the most common tools.

| Agent tool | How to check usage | How to free up space |
| :--- | :--- | :--- |
| **Google Antigravity** | The conversation log in `transcript.jsonl` shows token counts (`input_tokens + cache_read_tokens` on the last `PLANNER_RESPONSE`), and can be watched with a `PreInvocation` hook (shown in Lab 8). | Run `/compact` or start a new chat after the plan is saved on disk. |
| **VS Code with GitHub Copilot** | A small meter or ring next to the chat box shows percentage usage when you hover or click it. | Type `/compact` in the chat box (optionally with a focus, like `/compact keep the API requirements`), or open a new chat session. |
| **Claude Code** | Type `/context` for a token breakdown, or turn on a persistent meter in the bottom bar with `/statusline`. | Run `/compact` or `/clear`. |
| **Cursor** | A status indicator at the top of the chat panel shows the percentage when you hover the icon or conversation title. | Start a new Agent chat when a subtask is done. |

</details>

By splitting work into three short phases (planning, focused building and verification) the agent does not drown in its own chat history. In the next two labs you will build both the `project-init` project scanner and the phased `feature-slice` build skill from scratch.
