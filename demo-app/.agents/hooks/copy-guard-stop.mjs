import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Read hook data from stdin, and let the agent finish if we already forced one retry this turn
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.continuationActive) {
    console.log(JSON.stringify({ decision: "done" }));
    process.exit(0);
}

// Run check-copy against demo-app (".." because the working directory for .agents/hooks.json is .agents/)
try {
    execFileSync("node", ["skills/copy-guard/scripts/check-copy.mjs", ".."], {
        encoding: "utf8",
    });

    console.log(JSON.stringify({ decision: "done" }));
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "continue",
            reason: `check-copy.mjs found rule violations that must be fixed before you finish:\n${details}`,
        })
    );
}