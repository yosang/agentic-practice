---
title: "Where skills should live"
description: "Test automatic discovery in practice with .agents/skills/ in my-website, and learn the difference between local and global skills."
order: 6
duration: "10 min"
kind: "lab"
---

## Why you had to point to lab/skills/ by hand

In Lab 2, you had to write `Use lab/skills/clean-ui` in the chat. The reason is simple. The `lab/skills/` folder is just our own practice folder in this workshop, not a standard path the code editor scans on startup.

For a code editor like Antigravity or VS Code with GitHub Copilot to discover a skill on startup (without you naming it in chat and without pasting it into `AGENTS.md`), it has to live in `.agents/skills/` at the root of the folder you have open as your workspace. Editors scan from the open workspace upward toward the repo root, never downward into subfolders.

## Try it yourself on my-website

Let us test this right away so you can see both `AGENTS.md` and `clean-ui` kick in all by themselves.

### Step 1. Clear my-website so only AGENTS.md remains

Delete `index.html` and the `css/` folder inside `lab/my-website/`, leaving only `lab/my-website/AGENTS.md`.

### Step 2. Copy clean-ui into .agents/skills/

Run the command for your operating system from the root of the main project (`agentic`).

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/my-website/.agents/skills
Copy-Item -Recurse -Force lab/skills/clean-ui lab/my-website/.agents/skills/
```

```bash
# Mac and Linux
mkdir -p lab/my-website/.agents/skills
cp -r lab/skills/clean-ui lab/my-website/.agents/skills/
```

Now `lab/my-website/` looks like this.

```text
my-website/
├── .agents/
│   └── skills/
│       └── clean-ui/
│           └── SKILL.md
└── AGENTS.md
```

### Step 3. Open my-website as its own workspace and rebuild the page

> **Switch workspace for this test.** Open the **`lab/my-website/` folder as its own workspace** in your editor (`File` and `Open Folder` on `lab/my-website`), so the editor reads `.agents/skills/` on startup just like in a normal standalone project.

Start a new chat and send this prompt, without mentioning folder names, `AGENTS.md`, or `clean-ui`.

> Build a simple product page with a header, an intro section with two buttons, a grid with four cards, a sidebar, and a footer.

Watch what happens. On startup, the editor read `name` and `description` from `.agents/skills/clean-ui/SKILL.md`. When it sees you asking for a webpage, it opens the rest of `clean-ui/SKILL.md` along with `AGENTS.md` on its own and builds modular CSS without badges, em dashes, or fluff on the first try.

## Why not just write a normal prompt

After a small test like this, it is completely natural to think a normal chat prompt would have been faster.

### Could I not just write everything in a regular prompt

Yes, for a one off webpage you build in ten minutes and never touch again, a regular prompt is faster. The value of `AGENTS.md` and `.agents/skills/` kicks in the moment a project lasts longer than one evening, or when you work with other people. In a regular chat, your rules vanish when the tab closes, so you end up copying and pasting a longer and longer instruction block into every new chat. When your rules live in Git alongside the code, you can open a brand new chat two weeks later and get the same result from one short sentence.

### Does the agent not spend context reading the files anyway

Imagine a real project with five skills (design, security, database, testing, and deploy) of around 60 lines each, 300 lines in total. When you open a new chat and ask the agent to write pure logic, like a JavaScript function for a shopping cart and discount codes or a new API endpoint, it **never** opens `clean-ui/SKILL.md`. It only reads the two lines in `description`, sees the task has nothing to do with design or copy, and skips the whole file. You only pay context for the one tool needed right now, never the whole toolshed at once.

### Why not just stay in the same chat so it remembers everything

Because long chats are the main reason AI written code gets messy. Every old failed attempt, rejected draft, and unrelated file rides along on every new reply. The whole strength of `AGENTS.md` and `.agents/skills/` is that you can **throw away the chat and start a completely clean conversation for every new task** with low noise, without losing the memory of how the project should be built.

## Project versus global and your own skills library

If you want a skill available in **every** project you open on your machine, you place it in your editor's global skills folder under your home directory (`C:\Users\<username>\.gemini\config\skills\` on Windows, `~/.gemini/config/skills/` on Mac and Linux in Antigravity).

Global skills still come with a clear trade off. Every global skill loads its `description` into every conversation across every project, and a broad design skill can trigger uninvited in a project where you did not want it.

| Location | Upside | Downside | Recommended use |
| :--- | :--- | :--- | :--- |
| **Per project (`.agents/skills/`)** | Zero noise in other projects, and travels in Git so teammates get the same setup | Must be copied into projects that need it | **Default choice.** Use for design rules, frontend, API workflows, and project specific checks |
| **Global (`~/.gemini/config/skills/`)** | Works everywhere without per project setup | Uses a bit of context in every project and can trigger where it does not belong | Stick to at most 2 to 4 truly general personal skills you always want |

To avoid hunting for your skills later, keep them together in one small GitHub repo of your own (for example `your-username/skills`). When you start a new school or client project, just copy the 1 or 2 folders you actually need into `.agents/skills/`.

> **Before moving to Module 2.** Open the main **`agentic` folder as your active workspace** again in your editor before starting Lab 3.
