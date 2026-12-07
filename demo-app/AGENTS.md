# Project rules for demo-app

This is a compact Node task app with a built in HTTP server.

## Fixed requirements

- The `/api/admin/export` endpoint must always require a valid `x-admin-token` and return `401` otherwise.
- Keep the server code free of external packages (only built in Node modules, only developer tools like Prettier in `devDependencies`).

## Mandatory checks before commit

- Run `npm test`.
- After editing HTML or Markdown, run `node .agents/skills/copy-guard/scripts/check-copy.mjs .`.
- When changing `server.js` or three or more files, run an independent review following `.agents/skills/proof-verify/SKILL.md`.