---
title: "The fuse box"
description: "How to solve the handover problem after weeks with AI agents by separating active context from passive storage on disk."
order: 1
duration: "7 min"
kind: "fagstoff"
---

## The handover problem

When you let agents build features for weeks, a new problem shows up the day you want to take back the keyboard yourself to change authentication or the data model. The code works, but you cannot remember which files own the logic or why a particular solution was chosen.

Think of a contractor renovating your house while you are at work. You do not need a written report every time they drive a screw or swap a light bulb. That is what `git log` is for. If the contractor moves the main water shutoff valve or wires a new main circuit, however, the circuit directory inside the **fuse box** has to be updated before the workday is over.

## Active context versus passive storage

The whole trick is to never mix what the agent needs to keep in its head at all times with the reference guide that sits quietly in a drawer. This pattern comes straight from real projects in production, where the codebase has grown to dozens of modules without the agent or the developer losing their bearings.

| Part | File in the project | Role and context cost |
| :--- | :--- | :--- |
| The tripwire | `AGENTS.md` (3 to 4 lines) | **Active context.** Costs almost nothing day to day because the agent ignores it on 90 percent of tasks, and only reacts when security, data models, or core structure change. |
| The code map | `docs/README.md` | **Passive storage (0 tokens normally).** A compact table called *Where in the code do I change X* with area, file path, and exact function names you can look up with `Ctrl+F`. |
| The decision log | `developerlog.md` | **Passive storage (0 tokens normally).** A tight ADR table ([Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html)) with one row per architecture choice explaining *why* that approach was picked and what traps to watch out for. |

## What a real Ctrl+F code map looks like

Instead of long walls of prose that nobody bothers reading, `docs/README.md` links each feature area straight to its file and exact search terms.

| Area | File | Key functions and search terms (`Ctrl+F`) |
| :--- | :--- | :--- |
| Database connection and migrations | `src/db/schema.js` | `runInTransaction`, `runSafeMigration` |
| Access control and HTTP routes | `server.js`, `src/middleware/auth.js` | `requireAuth`, `assertStaffAccess` |
| Real time updates and Web Push | `src/realtime/socket-push.js` | `broadcastStateRefresh`, `sendPushToUser` |

When you open the project again a month later to write code yourself, you spend 20 seconds in `docs/README.md`, press `Ctrl+F` on the function name, and land right on the exact line. In the next lesson, you will build this entire loop in `demo-app`.
