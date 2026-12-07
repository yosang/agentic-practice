import fs from "node:fs";
import path from "node:path";

/**
 * Phase gate for feature-slice. Checks that the previous phase is recorded as
 * completed on disk before the next phase is allowed to start.
 * Exit codes: 0 = green light, 1 = blocked by missing state, 2 = invalid arguments.
 */
const buildId = process.argv[2];
const nextPhase = Number(process.argv[3]);

// Phase 1 has no prerequisites, so the check applies from Phase 2 and up
if (!buildId || !Number.isInteger(nextPhase) || nextPhase < 2) {
    console.error("Usage: node verify-phase.mjs <build-id> <phase-number-from-2>");
    process.exit(2);
}

// Read the state file from disk and confirm the previous phase is done
const statePath = path.resolve(".build-state", `${buildId}.json`);

if (!fs.existsSync(statePath)) {
    console.error(`STOP. No state file found for "${buildId}". Run Phase 1 first.`);
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const requiredPhase = nextPhase - 1;
const completed = Array.isArray(state.completedPhases) ? state.completedPhases : [];

if (!completed.includes(requiredPhase)) {
    console.error(
        `STOP. Cannot start Phase ${nextPhase} because Phase ${requiredPhase} is not marked as completed in ${statePath}.`,
    );
    process.exit(1);
}

console.log(`PASS. Ready for Phase ${nextPhase} on "${buildId}".`);
process.exit(0);
