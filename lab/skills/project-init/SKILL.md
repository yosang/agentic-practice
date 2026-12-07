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