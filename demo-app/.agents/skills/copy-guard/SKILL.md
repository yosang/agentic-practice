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
node .agents/skills/copy-guard/scripts/check-copy.mjs <folder-or-file>
```

## What to do on errors

- Exit code `0` means zero findings. You can move on.
- Exit code `1` lists each issue with file path and line number. Fix every
  line and run the script again until it returns `0`.
