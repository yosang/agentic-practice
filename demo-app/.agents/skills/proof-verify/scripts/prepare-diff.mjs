import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const targetRepo = process.argv[2] || ".";
const configPath = process.argv[3];

/**
 * Runs a git command in the target folder and returns the text output directly.
 * execFileSync passes arguments as an array without shell parsing, so special
 * characters in file names are handled safely.
 * @param {string[]} args
 * @returns {string}
 */
function runGit(args) {
    return execFileSync("git", args, {
        cwd: path.resolve(targetRepo),
        encoding: "utf8",
    }).trim();
}

// Part 1: Ask Git which files in the target folder were changed or created, and grab the code diff
const trackedRaw = runGit(["diff", "--name-only", "."]);
const untrackedRaw = runGit(["ls-files", "--others", "--exclude-standard", "."]);
const changedFiles = [
    ...(trackedRaw ? trackedRaw.split(/\r?\n/) : []),
    ...(untrackedRaw ? untrackedRaw.split(/\r?\n/) : []),
];
const diffText = runGit(["diff", "."]);

if (changedFiles.length === 0) {
    console.log("No uncommitted changes found in the working folder.");
    process.exit(0);
}

// Part 2: Load the project's thresholds and rules from the JSON file (or fall back to simple defaults)
let config = {
    project: path.basename(path.resolve(targetRepo)),
    thresholds: { minFilesChanged: 3, alwaysVerify: [] },
    rules: [],
};

if (configPath && fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
}

// Mark verification as required when many files changed, or when a sensitive file (like server.js) was touched
const sensitiveHits = changedFiles.filter((file) =>
    config.thresholds.alwaysVerify.some((pattern) => file.includes(pattern)),
);

const shouldVerify =
    changedFiles.length >= config.thresholds.minFilesChanged || sensitiveHits.length > 0;

// Part 3: Print a clean review packet with only facts, rules and raw diff (zero chat noise)
console.log("# REVIEW PACKET FOR INDEPENDENT VERIFICATION");
console.log("");
console.log(`Project: ${config.project}`);
console.log(`Changed files count: ${changedFiles.length}`);
console.log(`Critical hits: ${sensitiveHits.length > 0 ? sensitiveHits.join(", ") : "None"}`);
console.log(`Recommended review: ${shouldVerify ? "REQUIRED" : "OPTIONAL"}`);
console.log("");
console.log("## Changed files");

for (const file of changedFiles) {
    console.log(`- ${file}`);
}

if (config.rules.length > 0) {
    console.log("");
    console.log("## Rules to check");

    for (const rule of config.rules) {
        console.log(`- ${rule}`);
    }
}

console.log("");
console.log("## Actual git diff");
console.log("```diff");
console.log(diffText);
console.log("```");
