# Phase 2. Focused build

Build only what was approved in Phase 1.

0. Run `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 2`
   before editing any code. Stop immediately if the script returns an error.
1. Keep the change small and focused (ideally under 150 to 200 lines).
2. Do not clean up or rewrite unrelated code in the same pass.
3. Update or add at least one test that proves the new feature works.
4. Move straight to Phase 3 once the change is saved on disk.
5. Add a short JSDoc comment above new helper functions and blank lines
   between logical steps so the code is easy to scan during manual review.
6. Update `.build-state/<build-id>.json` to `"completedPhases": [1, 2]`
   before moving on to Phase 3.
