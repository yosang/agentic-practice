---
name: proof-verify
description: >-
    Independent review of code changes following the Proof Agent pattern. Always
    use when three or more files changed, when critical files were touched, or
    when the user asks for independent verification before a commit.
---

# proof-verify

The agent that wrote the code may never approve its own work.

## Workflow

1. Run `node .agents/skills/proof-verify/scripts/prepare-diff.mjs . proof.json`
   inside `demo-app/` to pull raw `git diff` and the project rules.
2. Start a separate subagent with no chat history from the build (or ask the
   user to paste the review packet into a fresh chat if the tool does not
   support subagents). Pass only the original request and the review packet
   from step 1.
3. Require the reviewer agent to reply with exactly one heading at the top of
   its response (`### PASS`, `### FAIL` or `### PARTIAL`).

## Requirements for the reviewer agent

- Do not trust the worker agent's summary.
- If the code satisfies the request and rules with no real bugs, reply
  `### PASS` and stop. Do not invent theoretical problems or turn style
  preferences into `### FAIL`.
- Each finding under `### FAIL` must list file name, line from the diff and
  concrete impact.
- If the code or tests were not run, use `### PARTIAL` instead of guessing
  that everything works.
