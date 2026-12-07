# Phase 3. Stabilize and verify

0. Run `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 3`
   before starting verification.
1. Run all available commands from `manifest.commands` in the order `format`,
   `test`, `typecheck`, `lint`, `build`. Skip only commands that are `null`.
2. If a command fails, fix the issue and run it again (max 3 attempts).
3. Remove any temporary debug code or unused variables.
4. Report the exact files that changed and which commands passed.
5. Once all tests in the manifest have passed, run `.agents/skills/proof-verify/SKILL.md`
   (`prepare-diff.mjs`) and complete an independent review before suggesting a commit.
