---
title: "Fork and clone the project"
description: "Make your own copy of the project on GitHub and clone it locally so you can save everything you build along the way."
order: 3
duration: "3 min"
kind: "fagstoff"
---

## Why you fork instead of cloning directly

When you clone a repository you do not own directly, you get a `Permission denied` error as soon as you try to run `git push`. By **forking** [github.com/yosang/agentic](https://github.com/yosang/agentic), GitHub creates your own full copy under your account, so you can commit and push your own work in `lab/` and `demo-app/` as often as you want.

## Fork and clone your own copy

1. Go to [github.com/yosang/agentic](https://github.com/yosang/agentic) and click **Fork** in the top right corner.
2. Clone your own copy to your machine (replace `<your-username>` with your GitHub username).

```bash
git clone https://github.com/<your-username>/agentic.git
cd agentic
```

3. If you are reading the course at [agentic.yosmel.no](https://agentic.yosmel.no), you do not need to install anything in the root folder and can go straight to the next lesson. If you want to run the course site locally at `http://localhost:3000`, run `npm install` and `npm run dev`.

<details>
<summary>Optional setup for updates, Issues, and Pull Requests</summary>

You do not need this to start Module 1, but the steps are here if you later want to pull updates from the original repo or contribute back.

### Keep your fork up to date with the original

Add the original repository as `upstream` once, so you can pull new lessons or fixes later.

```bash
git remote add upstream https://github.com/yosang/agentic.git
git fetch upstream
git merge upstream/main
```

### Report a bug or send a Pull Request

If you spot a typo or something unclear, feel free to open an **Issue** at [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues). If you want to suggest a change yourself, use a separate branch so your own exercises in `lab/` do not get mixed in.

```bash
git checkout -b fix/short-description
git add <the-files-you-changed>
git commit -m "Short description of the change"
git push -u origin fix/short-description
```

Then open your fork on GitHub and click **Compare & pull request**.

</details>
