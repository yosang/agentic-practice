---
name: feature-slice
description: >-
    Builds a new feature step by step in three phases (plan, focused build and
    verify) guided by the project manifest. Use when adding a new feature, a new
    API endpoint or a new UI component.
---

# feature-slice

Step by step building that keeps context usage low and prevents the agent
from writing code before the plan is approved.

## Prerequisite

Read the project manifest before starting (`project.manifest.json` or the
matching file under `lab/manifests/`). If it does not exist, or if
`package.json` or `discover.mjs` is newer than the manifest, run
`project-init` (`discover.mjs`) first so the manifest is always up to date.

## Phases loaded one at a time

| Phase   | File to read                   | Stop point                   |
| :------ | :----------------------------- | :--------------------------- |
| Phase 1 | `references/phase-1-plan.md`   | Yes, wait for user approval  |
| Phase 2 | `references/phase-2-build.md`  | No, move on to Phase 3       |
| Phase 3 | `references/phase-3-verify.md` | Yes, present verified result |
