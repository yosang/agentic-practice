import assert from "node:assert/strict";
import { createServer } from "./server.js";

const server = createServer();
await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();

try {
    const tasksRes = await fetch(`http://127.0.0.1:${port}/api/tasks`);
    assert.equal(tasksRes.status, 200);
    const body = await tasksRes.json();
    assert.equal(Array.isArray(body.tasks), true);

    const allFilterRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=all`);
    assert.equal(allFilterRes.status, 200);
    const allFilterBody = await allFilterRes.json();
    assert.equal(allFilterBody.tasks.length, body.tasks.length);

    const emptyStatusRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=`);
    assert.equal(emptyStatusRes.status, 200);
    const emptyStatusBody = await emptyStatusRes.json();
    assert.equal(emptyStatusBody.tasks.length, body.tasks.length);

    const activeFilterRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=active`);
    assert.equal(activeFilterRes.status, 200);
    const activeFilterBody = await activeFilterRes.json();
    assert.equal(activeFilterBody.tasks.length > 0, true);
    assert.equal(
        activeFilterBody.tasks.every((t) => t.done === false),
        true,
    );

    const completedFilterRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=completed`);
    assert.equal(completedFilterRes.status, 200);
    const completedFilterBody = await completedFilterRes.json();
    assert.equal(completedFilterBody.tasks.length > 0, true);
    assert.equal(
        completedFilterBody.tasks.every((t) => t.done === true),
        true,
    );

    const invalidFilterRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=ukjent`);
    assert.equal(invalidFilterRes.status, 400);

    const uncompleteFirstRes = await fetch(`http://127.0.0.1:${port}/api/tasks/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: false }),
    });
    assert.equal(uncompleteFirstRes.status, 200);

    const emptyCompletedRes = await fetch(`http://127.0.0.1:${port}/api/tasks?status=completed`);
    assert.equal(emptyCompletedRes.status, 200);
    const emptyCompletedBody = await emptyCompletedRes.json();
    assert.deepEqual(emptyCompletedBody.tasks, []);

    const restoreFirstRes = await fetch(`http://127.0.0.1:${port}/api/tasks/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: true }),
    });
    assert.equal(restoreFirstRes.status, 200);

    const indexRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(indexRes.status, 200);
    const indexHtml = await indexRes.text();
    assert.equal(indexHtml.includes('data-filter="all"'), true);
    assert.equal(indexHtml.includes('data-filter="active"'), true);
    assert.equal(indexHtml.includes('data-filter="completed"'), true);

    const createRes = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "  Ny oppgave  " }),
    });
    assert.equal(createRes.status, 201);
    const createdBody = await createRes.json();
    assert.equal(createdBody.task.title, "Ny oppgave");
    assert.equal(createdBody.task.done, false);
    assert.equal(typeof createdBody.task.id, "number");

    const afterCreateRes = await fetch(`http://127.0.0.1:${port}/api/tasks`);
    const afterCreateBody = await afterCreateRes.json();
    assert.equal(
        afterCreateBody.tasks.some((t) => t.id === createdBody.task.id && t.title === "Ny oppgave"),
        true,
    );

    const duplicateRes = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "  ny oppgave " }),
    });
    assert.equal(duplicateRes.status, 409);

    const afterDuplicateRes = await fetch(`http://127.0.0.1:${port}/api/tasks`);
    const afterDuplicateBody = await afterDuplicateRes.json();
    assert.equal(afterDuplicateBody.tasks.length, afterCreateBody.tasks.length);

    const missingTitleRes = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
    });
    assert.equal(missingTitleRes.status, 400);

    const emptyTitleRes = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "   " }),
    });
    assert.equal(emptyTitleRes.status, 400);

    const invalidJsonRes = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{ugyldig",
    });
    assert.equal(invalidJsonRes.status, 400);

    const markDoneRes = await fetch(`http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: true }),
    });
    assert.equal(markDoneRes.status, 200);
    const markedDoneBody = await markDoneRes.json();
    assert.equal(markedDoneBody.task.id, createdBody.task.id);
    assert.equal(markedDoneBody.task.done, true);

    const afterMarkDoneRes = await fetch(`http://127.0.0.1:${port}/api/tasks`);
    const afterMarkDoneBody = await afterMarkDoneRes.json();
    assert.equal(
        afterMarkDoneBody.tasks.some((t) => t.id === createdBody.task.id && t.done === true),
        true,
    );

    const markDoneAgainRes = await fetch(
        `http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ done: true }),
        },
    );
    assert.equal(markDoneAgainRes.status, 200);
    const markedDoneAgainBody = await markDoneAgainRes.json();
    assert.equal(markedDoneAgainBody.task.done, true);

    const markUndoneRes = await fetch(`http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: false }),
    });
    assert.equal(markUndoneRes.status, 200);
    const markedUndoneBody = await markUndoneRes.json();
    assert.equal(markedUndoneBody.task.done, false);

    const patchMissingDoneRes = await fetch(
        `http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({}),
        },
    );
    assert.equal(patchMissingDoneRes.status, 400);

    const patchInvalidDoneRes = await fetch(
        `http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ done: "ja" }),
        },
    );
    assert.equal(patchInvalidDoneRes.status, 400);

    const patchInvalidJsonRes = await fetch(
        `http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: "{ugyldig",
        },
    );
    assert.equal(patchInvalidJsonRes.status, 400);

    const patchMissingTaskRes = await fetch(`http://127.0.0.1:${port}/api/tasks/9999`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: true }),
    });
    assert.equal(patchMissingTaskRes.status, 404);

    const patchInvalidIdRes = await fetch(`http://127.0.0.1:${port}/api/tasks/abc`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: true }),
    });
    assert.equal(patchInvalidIdRes.status, 404);

    const deleteRes = await fetch(`http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`, {
        method: "DELETE",
    });
    assert.equal(deleteRes.status, 204);
    assert.equal(await deleteRes.text(), "");

    const afterDeleteRes = await fetch(`http://127.0.0.1:${port}/api/tasks`);
    const afterDeleteBody = await afterDeleteRes.json();
    assert.equal(
        afterDeleteBody.tasks.some((t) => t.id === createdBody.task.id),
        false,
    );

    const deleteAgainRes = await fetch(
        `http://127.0.0.1:${port}/api/tasks/${createdBody.task.id}`,
        { method: "DELETE" },
    );
    assert.equal(deleteAgainRes.status, 404);

    const deleteMissingRes = await fetch(`http://127.0.0.1:${port}/api/tasks/9999`, {
        method: "DELETE",
    });
    assert.equal(deleteMissingRes.status, 404);

    const deleteInvalidIdRes = await fetch(`http://127.0.0.1:${port}/api/tasks/abc`, {
        method: "DELETE",
    });
    assert.equal(deleteInvalidIdRes.status, 404);

    const adminRes = await fetch(`http://127.0.0.1:${port}/api/admin/export`);
    assert.equal(adminRes.status, 401);

    console.log("Alle tester i demo-app bestod.");
} finally {
    server.close();
}
