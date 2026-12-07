import fs from "node:fs";
import path from "node:path";

const ALLOWED_EXTENSIONS = new Set([".md", ".html", ".txt"]);
const IGNORED_DIRS = new Set(["node_modules", ".git", ".next", ".agents", ".build-state"]);

/**
 * Finds all relevant text files from a single file or a full folder tree,
 * skipping heavy system folders like node_modules, .git and .next.
 * @param {string} targetPath
 * @returns {string[]} List of file paths to check
 */
function collectFiles(targetPath) {
    const stat = fs.statSync(targetPath);

    if (stat.isFile()) {
        return [targetPath];
    }

    const results = [];

    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        if (IGNORED_DIRS.has(entry.name)) continue;

        const fullPath = path.join(targetPath, entry.name);

        // Walk recursively into subfolders so every level is included
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath));
        } else if (ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
            results.push(fullPath);
        }
    }

    return results;
}

/**
 * Checks the lines of a file and returns a list of any rule violations.
 * @param {string} filePath
 * @returns {Array<{ filePath: string, lineNumber: number, rule: string, text: string }>}
 */
function checkFile(filePath) {
    // Support line endings on both Windows (CRLF) and Mac/Linux (LF)
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    const findings = [];

    let inCodeBlock = false;

    lines.forEach((line, index) => {
        const lineNumber = index + 1;

        // Skip fenced code blocks in Markdown so real code examples do not trigger false alarms
        if (line.trim().startsWith("```")) {
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) return;

        // Strip inline code in single backticks before checking characters so rule descriptions do not trigger false alarms
        const proseLine = line.replace(/`[^`]*`/g, "");

        // Catch em and en dashes (— and –), while letting a normal hyphen (-) pass
        if (proseLine.includes("—") || proseLine.includes("–")) {
            findings.push({ filePath, lineNumber, rule: "Contains dash", text: line.trim() });
        }

        // Catch middot (·), not a normal period (.)
        if (proseLine.includes("·")) {
            findings.push({ filePath, lineNumber, rule: "Contains middot", text: line.trim() });
        }

        // Check for colons in Markdown (# Title:) or HTML (<h1>Title:</h1>) headings
        const isMarkdownHeading = /^#{1,6}\s+.*:/.test(line);
        const isHtmlHeading = /<h[1-6][^>]*>[^<]*:[^<]*<\/h[1-6]>/i.test(line);

        if (isMarkdownHeading || isHtmlHeading) {
            findings.push({ filePath, lineNumber, rule: "Colon in heading", text: line.trim() });
        }
    });

    return findings;
}

// Read the target folder or file from the command line (0 = clean, 1 = findings, 2 = missing argument)
const target = process.argv[2];

if (!target) {
    console.error("Usage: node check-copy.mjs <file-or-folder>");
    process.exit(2);
}

const files = collectFiles(path.resolve(target));
const allFindings = files.flatMap(checkFile);

// Exit code 1 lets both coding agents and GitHub Actions catch the failure automatically
if (allFindings.length > 0) {
    for (const item of allFindings) {
        console.log(`${item.filePath}:${item.lineNumber} [${item.rule}] ${item.text}`);
    }
    console.error(`\nFound ${allFindings.length} rule violations.`);
    process.exit(1);
}

console.log(`OK. Checked ${files.length} files with no findings.`);
process.exit(0);
