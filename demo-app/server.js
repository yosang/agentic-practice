import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4000;

const tasks = [
    { id: 1, title: "Les Modul 1 i kurset", done: true },
    { id: 2, title: "Bygg ditt første sjekkskript", done: false },
];

/**
 * Extracts a positive integer task ID from a `/api/tasks/:id` path.
 * @param {string | undefined} url
 * @returns {number | null}
 */
function parseTaskId(url) {
    const match = typeof url === "string" ? /^\/api\/tasks\/(\d+)$/.exec(url) : null;
    if (!match) {
        return null;
    }

    const id = Number(match[1]);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function createServer() {
    return http.createServer((req, res) => {
        if (req.url === "/api/tasks" && req.method === "GET") {
            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            res.end(JSON.stringify({ tasks }));
            return;
        }

        if (req.url === "/api/tasks" && req.method === "POST") {
            let rawBody = "";
            req.on("data", (chunk) => {
                rawBody += chunk;
            });
            req.on("end", () => {
                let payload;
                try {
                    payload = JSON.parse(rawBody);
                } catch {
                    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                    res.end(JSON.stringify({ error: "Ugyldig JSON" }));
                    return;
                }

                const title = typeof payload?.title === "string" ? payload.title.trim() : "";
                if (!title) {
                    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                    res.end(JSON.stringify({ error: "Mangler gyldig title" }));
                    return;
                }

                const isDuplicate = tasks.some(
                    (t) => t.title.trim().toLowerCase() === title.toLowerCase(),
                );
                if (isDuplicate) {
                    res.writeHead(409, { "Content-Type": "application/json; charset=utf-8" });
                    res.end(
                        JSON.stringify({ error: "Oppgave med denne tittelen finnes allerede" }),
                    );
                    return;
                }

                const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
                const task = { id: nextId, title, done: false };
                tasks.push(task);

                res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ task }));
            });
            return;
        }

        if (
            req.method === "PATCH" &&
            typeof req.url === "string" &&
            /^\/api\/tasks\/[^/]+$/.test(req.url)
        ) {
            const taskId = parseTaskId(req.url);
            const task = taskId === null ? undefined : tasks.find((t) => t.id === taskId);

            if (!task) {
                res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ error: "Oppgave ikke funnet" }));
                return;
            }

            let rawBody = "";
            req.on("data", (chunk) => {
                rawBody += chunk;
            });
            req.on("end", () => {
                let payload;
                try {
                    payload = JSON.parse(rawBody);
                } catch {
                    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                    res.end(JSON.stringify({ error: "Ugyldig JSON" }));
                    return;
                }

                if (typeof payload?.done !== "boolean") {
                    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                    res.end(JSON.stringify({ error: "Mangler gyldig done" }));
                    return;
                }

                task.done = payload.done;

                res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ task }));
            });
            return;
        }

        if (
            req.method === "DELETE" &&
            typeof req.url === "string" &&
            /^\/api\/tasks\/[^/]+$/.test(req.url)
        ) {
            const taskId = parseTaskId(req.url);
            const taskIndex = taskId === null ? -1 : tasks.findIndex((t) => t.id === taskId);

            if (taskIndex === -1) {
                res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ error: "Oppgave ikke funnet" }));
                return;
            }

            tasks.splice(taskIndex, 1);
            res.writeHead(204);
            res.end();
            return;
        }

        if (req.url === "/api/admin/export" && req.method === "GET") {
            const expectedToken = process.env.ADMIN_TOKEN;
            const token = req.headers["x-admin-token"];
            if (!expectedToken || token !== expectedToken) {
                res.writeHead(401, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ error: "Mangler gyldig tilgang" }));
                return;
            }
            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            res.end(JSON.stringify({ exportedAt: new Date().toISOString(), count: tasks.length }));
            return;
        }

        if (req.url === "/" || req.url === "/index.html") {
            const html = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end(html);
            return;
        }

        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Ikke funnet");
    });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    createServer().listen(PORT, () => {
        console.log(`Demo app kjører på http://localhost:${PORT}`);
    });
}
