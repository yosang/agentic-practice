---
title: "Lab 3. Build your first check script"
description: "Turn the writing rules from Module 1 into a fast Node script in copy-guard, and catch three built in errors in demo-app with exact line numbers."
order: 1
duration: "35 min"
kind: "lab"
---

## From soft text rules to hard facts

In Module 1 you saw how far you can get with short text rules in `AGENTS.md` and `SKILL.md`. A good principle going forward is to separate tasks that need **judgment** (structuring CSS, writing readable copy or planning a new route) from tasks that need **mechanical precision** (finding forbidden characters with line numbers, grabbing raw `git diff` or running tests).

In Lab 2 we wrote the rules against dashes, middots and colons in headings as plain text in `clean-ui/SKILL.md`. Once a project grows, a language model can still slip up and miss a line. A small Node script uses zero tokens, finishes in a tenth of a second, and returns the exact same answer every single time (*deterministic*). If the script finds a violation it exits with code `1`, and if everything is clean you get `0`.

In this lab you will build the `copy-guard` skill inside `lab/` with two files and zero external npm packages.

1. `lab/skills/copy-guard/SKILL.md` which tells the agent when and how to run the script.
2. `lab/skills/copy-guard/scripts/check-copy.mjs` which scans text files and exits with code `1` on em or en dashes (`—` or `–`), middots (`·`) or colons in a heading.

> **Active workspace and quick check of the practice app.** Work from the root folder `agentic` throughout this lab. Starting in Module 2 we test our scripts against `demo-app/`, which requires Node 20 or newer. Run `node -v` and `npm --prefix demo-app test` in your terminal first so you see the tests reply `Alle tester i demo-app bestod.` If you want to look at the app in your browser, run `npm --prefix demo-app start` and open `http://localhost:4000`.

## Step 1. Create the folders

Run the command for your operating system from the root of `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/copy-guard/scripts
```

```bash
# Mac and Linux
mkdir -p lab/skills/copy-guard/scripts
```

## Step 2. Write SKILL.md with a clear YAML trigger

Create `lab/skills/copy-guard/SKILL.md` and paste the content below.

````markdown
---
name: copy-guard
description: >-
  Mechanical copy check for HTML, Markdown and UI text. Always run after
  editing text files to catch em dashes, en dashes, middots and colons in
  headings with exact line numbers.
---

# copy-guard

Language models often write em dashes, middots and colons in headings even
when told not to. This skill hands the check over to a script instead of
guessing.

## When to run the check

Run the script after any edit to `.html`, `.md` or `.txt` files before you
report back as done.

## Command

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs <folder-or-file>
```

## What to do on errors

- Exit code `0` means zero findings. You can move on.
- Exit code `1` lists each issue with file path and line number. Fix every
  line and run the script again until it returns `0`.
````

Notice two things here. The YAML field `description` states both *what* the skill does and *when* it should run, and the whole file is under 35 lines.

## Step 3. Write the script in Node

Create `lab/skills/copy-guard/scripts/check-copy.mjs` and paste the code below. You do not need to memorize every regex pattern. Focus on the main flow across the three parts (find files, check each line and exit with code `0` or `1`), and we will walk through the key parts right under the code.

```javascript
import fs from "node:fs";
import path from "node:path";

const ALLOWED_EXTENSIONS = new Set([".md", ".html", ".txt"]);
const IGNORED_DIRS = new Set(["node_modules", ".git", ".next", ".agents", ".build-state"]);

/**
 * Finds all relevant text files from a single file or a full folder tree,
 * skipping heavy system folders like node_modules, .git and .next.
 * @param {string} targetPath
 * @returns {string[]} List of file paths to check
 */
function collectFiles(targetPath) {
    const stat = fs.statSync(targetPath);

    if (stat.isFile()) {
        return [targetPath];
    }

    const results = [];

    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        if (IGNORED_DIRS.has(entry.name)) continue;

        const fullPath = path.join(targetPath, entry.name);

        // Walk recursively into subfolders so every level is included
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath));
        } else if (ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
            results.push(fullPath);
        }
    }

    return results;
}

/**
 * Checks the lines of a file and returns a list of any rule violations.
 * @param {string} filePath
 * @returns {Array<{ filePath: string, lineNumber: number, rule: string, text: string }>}
 */
function checkFile(filePath) {
    // Support line endings on both Windows (CRLF) and Mac/Linux (LF)
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    const findings = [];

    let inCodeBlock = false;

    lines.forEach((line, index) => {
        const lineNumber = index + 1;

        // Skip fenced code blocks in Markdown so real code examples do not trigger false alarms
        if (line.trim().startsWith("```")) {
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) return;

        // Strip inline code in single backticks before checking characters so rule descriptions do not trigger false alarms
        const proseLine = line.replace(/`[^`]*`/g, "");

        // Catch em and en dashes (— and –), while letting a normal hyphen (-) pass
        if (proseLine.includes("—") || proseLine.includes("–")) {
            findings.push({ filePath, lineNumber, rule: "Contains dash", text: line.trim() });
        }

        // Catch middot (·), not a normal period (.)
        if (proseLine.includes("·")) {
            findings.push({ filePath, lineNumber, rule: "Contains middot", text: line.trim() });
        }

        // Check for colons in Markdown (# Title:) or HTML (<h1>Title:</h1>) headings
        const isMarkdownHeading = /^#{1,6}\s+.*:/.test(line);
        const isHtmlHeading = /<h[1-6][^>]*>[^<]*:[^<]*<\/h[1-6]>/i.test(line);

        if (isMarkdownHeading || isHtmlHeading) {
            findings.push({ filePath, lineNumber, rule: "Colon in heading", text: line.trim() });
        }
    });

    return findings;
}

// Read the target folder or file from the command line (0 = clean, 1 = findings, 2 = missing argument)
const target = process.argv[2];

if (!target) {
    console.error("Usage: node check-copy.mjs <file-or-folder>");
    process.exit(2);
}

const files = collectFiles(path.resolve(target));
const allFindings = files.flatMap(checkFile);

// Exit code 1 lets both coding agents and GitHub Actions catch the failure automatically
if (allFindings.length > 0) {
    for (const item of allFindings) {
        console.log(`${item.filePath}:${item.lineNumber} [${item.rule}] ${item.text}`);
    }
    console.error(`\nFound ${allFindings.length} rule violations.`);
    process.exit(1);
}

console.log(`OK. Checked ${files.length} files with no findings.`);
process.exit(0);
```

### How the key parts of the code work

- `process.argv[2]` grabs the argument you type after the script name in the terminal (for example `demo-app`).
- `collectFiles()` walks through the folder and its subfolders, skips system folders like `node_modules`, `.git` and `.agents`, and collects only `.md`, `.html` and `.txt` files.
- `inCodeBlock` and `proseLine` turn off the check inside fenced code blocks and single backticks in Markdown so code examples do not trigger false alarms.
- `process.exit(1)` is the engine behind automation. When a script exits with `1`, both an AI agent and a build server know right away that something needs fixing. Exit code `0` means green light.

## Step 4. Test the script against demo-app

Run your script against the practice project `demo-app/`.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Because `demo-app/public/index.html` ships with three deliberate copy errors, you should get three exact hits in the terminal.

```text
...\demo-app\public\index.html:10 [Colon in heading] <h1>Status: Mine oppgaver</h1>
...\demo-app\public\index.html:11 [Contains dash] <p>En enkel demo — laget for å teste skriptsjekker i workshopen.</p>
...\demo-app\public\index.html:12 [Contains middot] <p>Frontend · Backend · Test</p>

Found 3 rule violations.
```

## Step 5. Fix the errors and save your baseline in Git

Open `demo-app/public/index.html` and rewrite the three lines as clean, natural text.

```html
<h1>My tasks</h1>
<p>A simple demo built to test script checks in the workshop.</p>
<p>Frontend, backend and test</p>
```

Run the command again to confirm the check passes.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Now the terminal should reply with a clean result.

```text
OK. Checked 2 files with no findings.
```

Commit the fixed HTML file to your own fork right away. That keeps these three lines out of `git diff` when we build the security check in Lab 4, and prevents noise when we hook up GitHub Actions and hooks in Module 4.

```bash
git add demo-app/public/index.html
git commit -m "Fix copy errors in demo-app"
```

## Try it on your website from Module 1

Because `check-copy.mjs` does not mention `demo-app` anywhere, you can point it at any folder. Try running it on the website your agent built in Module 1.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs lab/my-website
```

Did you get `OK` on the first try, or did the script catch a hidden dash or colon that slipped past the plain text rule in `clean-ui`?

This pairing is worth its weight in gold once you have several skills in the same project. `clean-ui` guides layout, cards and readable copy with judgment along the way, while `copy-guard` steps in at the end as a mechanical safety net. But what do we do when a bug is *not* about punctuation, and instead about a missing security check in the server code? We solve that with **Proof Agent** in the next lesson.
