---
title: "Wrap up and next steps"
description: "A summary of the full chain you built across five modules, how to bring it into your daily work, and how you can contribute."
order: 3
duration: "8 min"
kind: "fagstoff"
---

## Congratulations, you made it

You have worked your way through all five modules and ten hands on labs, from your very first `AGENTS.md` to a complete, self running development workflow with phases, a state file, independent verification, hooks, CI, and a passive code map.

## The full chain you built

Instead of loose tips scattered across a chat, you have put together a full architecture where every piece has a clear job.

| Part of the chain | Where it lives | What it does for you |
| :--- | :--- | :--- |
| **Fixed project rules (Level 2)** | `AGENTS.md` | Keeps fixed requirements, test commands, and tripwires visible in every chat without filling the context window |
| **Project map (Level 1)** | `project-init` and `project.manifest.json` | Scans `package.json` and folder structure so the agent never guesses commands |
| **Phased building (Level 1)** | `feature-slice`, `.build-state/`, and `verify-phase.mjs` | Forces an approved plan in Phase 1, focused building in Phase 2, and a mechanical phase gate across sessions |
| **Mechanical quality checks (Level 3)** | `copy-guard`, hooks, and GitHub Actions | Catches rule violations deterministically with `exit 0` or `1`, both locally via a `Stop` hook and in CI |
| **Independent review (Level 1 and 2)** | `proof-verify`, `prepare-diff.mjs`, and `proof.json` | Sends the raw `git diff` to a fresh reviewer agent with no chat history that replies `PASS`, `FAIL`, or `PARTIAL` |
| **Ownership and handover (Level 1 and 2)** | `architecture-trail`, `docs/README.md`, and `developerlog.md` | Keeps a `Ctrl+F` code map and compact ADR decisions updated only when real architecture changes happen |

Together, these six pieces form a closed loop where you describe what the user needs, approve a short plan, let the agent build and test inside fixed guardrails, let an independent reviewer and a hook guard the edges, and end up with code you understand and own yourself.

## What you learned under the hood

Behind all the files and scripts sit four simple principles that will outlast both today's models and today's editors.

1. **Short context beats long prompts.** Progressive disclosure in `.agents/skills/` means the agent only loads what it actually needs right now.
2. **Let models use judgment and let scripts handle facts.** Language models are great at solving problems, but weak at remembering mechanical rules in long chats. Small Node scripts never forget.
3. **Use the three control levels on purpose.** **Level 1** (`SKILL.md`) for on demand workflows, **Level 2** (`AGENTS.md`) for fixed project rules, and **Level 3** (hooks and GitHub Actions) as the final safety net for anything that can never slip through.
4. **You own the code.** A good workflow keeps you in the driver's seat so you can take back the keyboard in 20 seconds when it really counts.

## How to use this in daily work

You do not need to copy the entire toolbox into every new project on day one. Start light and add pieces as the project grows.

On **day 1 of a new project**, it is enough to drop in a short `AGENTS.md` under 20 lines with your test commands and key security rules, and bring `feature-slice` and `architecture-trail` into `.agents/skills/`.

Once **the project grows to more files or teammates**, add `proof-verify` with a simple `proof.json` for your most critical files and set up a fast GitHub Actions check on `push` and `pull_request`. Whenever a bug shows up that should never slip through again, write a small deterministic script and wire it in as a hook or a CI gate.

When you want to **build brand new skills yourself**, you do not have to start with a blank file and guess every rule up front. Solve the task once together with the agent in a regular chat and correct mistakes along the way until the result clicks. Before closing the conversation, ask the agent to summarize what worked and the mistakes you fixed into a new, lean `SKILL.md` in `.agents/skills/`.

Before you hand in a school assignment, an exam, or a Pull Request at work, do a quick check with your editor closed. Can you explain in your own words why the data model, guardrails, and security checks are built the way they are, and keep writing in those files without help? If the answer is no, the agent made engineering calls you were supposed to make yourself.

If you want to practice more right away, copy `demo-app/` out on its own, run `git init`, and keep building new features on it as your own repo. That is the fastest way to get the whole chain into muscle memory on a real little project.

## Questions, feedback, and contributions

This workshop is a living, open source project, and feedback from people who went through it makes it better for everyone who comes next.

- If you have questions about anything in the curriculum, spotted a bug, or found an explanation unclear, feel free to open an **Issue** at [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).
- If you have ideas for improvements, more examples, or fixes you want to contribute yourself, a **Pull Request** at [github.com/yosang/agentic](https://github.com/yosang/agentic) is very welcome.

<details>
<summary>Psst... made it all the way here? Click for a small easter egg and one last challenge</summary>

Up until now you have practiced on labs, simple CSS building, and a `demo-app` small enough that any agent can add features to it in its sleep. You have not yet tried yourself on a **real codebase**!

A real codebase is already established before you arrive. One or more developers have worked on it before, it is structured in a deliberate way, and dropping in your very first feature can feel pretty intimidating. I felt the exact same way when I started building on top of my own booking system, [Ember Booking](https://yosmel.no).

So now it is your turn. I have a special request for you on the very course portal you are reading right now. I would love a feature where we can **open and close the sidebar navigation** on desktop, so the lesson content becomes centered and completely free of distractions while reading. Can you add that?

Here is how I recommend going about it so you can be sure your agent does not break things along the way.

1. **Open `agentic` in its own workspace.** Open the root folder of your `agentic` fork as its own workspace in your editor, and create a new branch from `main` (for example `git checkout -b feature/toggle-sidebar`).
2. **Set up `.agents/skills/` and your architecture.** If you already have your labs sitting there, turn them into an `.agents/skills/` folder at the root of `agentic` and set up the full agentic development architecture you built during the course (including manifest, phase gate, and independent verification).
3. **Build on the existing `AGENTS.md`.** In the root folder there is already an `AGENTS.md` file generated by Next.js. Leave that existing block alone, and add your own project rules underneath for this task (like running `npm run typecheck`, following the styles in `app/globals.css`, and keeping the mobile menu intact). Note that the Next.js block contains em dashes that `next dev` writes back automatically, so if you include `copy-guard` or the `Stop` hook here, either point the script at specific folders (like `lessons` and `docs`) or have `check-copy.mjs` skip `AGENTS.md`.
4. **Build it and test by hand.** Once everything is in place and you feel confident, ask your agent to build the feature. Run `npm install` (if you have not already) and `npm run dev`, open the course portal locally at `http://localhost:3000`, and test the feature thoroughly yourself in the browser.
5. **Submit a Pull Request.** When you are happy with it, stage only the files that belong to the feature itself in your commit (so your exercises in `lab/` and `.agents/` stay out) and open a **Pull Request** to me at [github.com/yosang/agentic](https://github.com/yosang/agentic). I will review your code before merging it into `main`.

Good luck!

</details>

Once again, congratulations on making it all the way through the workshop, and best of luck with everything you build next!
