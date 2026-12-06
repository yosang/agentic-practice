---
title: "Lab 5. Build the project-init scanner"
description: "Write a Node script that scans any project and generates an accurate project manifest with zero guessing."
order: 2
duration: "35 min"
kind: "lab"
---

## Let a script map the project for you

Writing manifest files by hand is tedious, and it is easy to forget to update them when `package.json` changes. That is why we start Module 3 by building `project-init` inside `lab/skills/project-init/`.

The script inspects any JavaScript or TypeScript project and outputs a ready JSON manifest with language, framework, folder layout and exact commands.

> **Active workspace.** Make sure you have the root folder `agentic` open as your workspace in the editor (switch back if you are still inside `demo-app/` from the end of Module 2).

## Step 1. Create the folders

Run the command for your operating system from the root of `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/project-init/scripts
```

```bash
# Mac and Linux
mkdir -p lab/skills/project-init/scripts
```

## Step 2. Write the scanner script in Node

Create `lab/skills/project-init/scripts/discover.mjs` and paste the code below.

```javascript
import fs from "node:fs";
import path from "node:path";

// Part 1: Verify that a project folder was passed in and that it contains package.json
const targetDir = process.argv[2];

if (!targetDir) {
    console.error("Usage: node discover.mjs <project-folder> [output-file]");
    process.exit(2);
}

const root = path.resolve(targetDir);
const pkgPath = path.join(root, "package.json");

if (!fs.existsSync(pkgPath)) {
    console.error(`No package.json found in ${root}`);
    process.exit(1);
}

// Part 2: Read scripts, packages, top level entries, framework and language straight from disk
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const scripts = pkg.scripts || {};
const deps = {
    ...(pkg.dependencies || {}),
    ...(pkg.devDependencies || {}),
};

const topEntries = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => !["node_modules", ".git", ".next"].includes(e.name))
    .map((e) => (e.isDirectory() ? `${e.name}/` : e.name))
    .sort();

const framework = deps.next
    ? "nextjs"
    : deps.react
        ? "react"
        : deps.express
            ? "express"
            : "node-builtin";

const language = fs.existsSync(path.join(root, "tsconfig.json")) ? "typescript" : "javascript";

// Part 3: Set missing npm scripts to null so agents never guess commands that do not exist
const manifest = {
    manifestVersion: "1.0",
    project: {
        name: pkg.name || path.basename(root),
        rootDir: targetDir,
        language,
        framework,
    },
    commands: {
        dev: scripts.dev ? "npm run dev" : null,
        build: scripts.build ? "npm run build" : null,
        test: scripts.test ? "npm test" : null,
        typecheck: scripts.typecheck ? "npm run typecheck" : null,
        lint: scripts.lint ? "npm run lint" : null,
    },
    structure: topEntries,
};

// Part 4: Save to a file if a path was passed as the second argument, otherwise print to the terminal
const outputPath = process.argv[3];
const json = JSON.stringify(manifest, null, 2);

if (outputPath) {
    fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
    fs.writeFileSync(path.resolve(outputPath), `${json}\n`, "utf8");
    console.log(`Wrote manifest to ${outputPath}`);
} else {
    console.log(json);
}
```

### Why `null` matters more than it looks

Without a manifest, an AI agent will often try `npm run lint` or `npm run build` out of habit, hit an error in the terminal, and burn both time and context debugging a command the project never had. When `discover.mjs` sets missing commands to `null`, the agent sees right away what actually exists and skips the rest.

## Step 3. Write SKILL.md for project-init

Create `lab/skills/project-init/SKILL.md` and paste the content below.

````markdown
---
name: project-init
description: >-
  Maps a JavaScript or TypeScript project and generates a ready project
  manifest (project.manifest.json) with commands, framework and folder layout.
  Run when starting on a new project or when the manifest is missing or out
  of date.
---

# project-init

Generates a neutral project manifest so other skills do not have to guess
frameworks, folder layout or test commands.

## How to run the skill

1. Run the script against the project folder.

```bash
node lab/skills/project-init/scripts/discover.mjs <project-folder> lab/manifests/<name>.manifest.json
```

2. Read the generated file and show a short summary to the user.
3. Ask only about values the script cannot detect on its own, such as which
   files are security critical.
````

## Step 4. Compare demo-app and the course portal itself

First run the script against `demo-app/` and save the result to `lab/manifests/demo-app.manifest.json`.

```bash
node lab/skills/project-init/scripts/discover.mjs demo-app lab/manifests/demo-app.manifest.json
```

Open the generated file `lab/manifests/demo-app.manifest.json`. You will see the full profile of the practice app (including `.agents/` and `proof.json` if you finished the end of Module 2).

```json
{
  "manifestVersion": "1.0",
  "project": {
    "name": "workshop-demo-app",
    "rootDir": "demo-app",
    "language": "javascript",
    "framework": "node-builtin"
  },
  "commands": {
    "dev": null,
    "build": null,
    "test": "npm test",
    "typecheck": null,
    "lint": null
  },
  "structure": [
    ".agents/",
    "README.md",
    "package.json",
    "proof.json",
    "public/",
    "server.js",
    "test.mjs"
  ]
}
```

Next run the exact same script against the root of the course portal itself (`.`) without saving to a file.

```bash
node lab/skills/project-init/scripts/discover.mjs .
```

Look at the difference in the terminal. The script automatically detects `"language": "typescript"`, `"framework": "nextjs"` and the commands `dev`, `build` and `typecheck`, while `lint` stays `null`. One script handles two completely different codebases without changing a single line. In the next lab we let the `feature-slice` build skill use this manifest to guide development.
