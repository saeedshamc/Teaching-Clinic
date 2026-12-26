// Tests for Next.js-style route handlers (run with: node --test test_routes.mjs)
import { test } from "node:test";
import assert from "node:assert/strict";
import { patients } from "./lib/store.js";

const base = "http://localhost:3000";

function makeRequest(method, path, body) {
  return new Request(`${base}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
}

test("GET /api/patients returns list", async () => {
  const { GET } = await import("./app/api/patients/route.js");
  const res = await GET(makeRequest("GET", "/api/patients"));
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(Array.isArray(data.data));
  assert.ok(data.meta.total >= 2);
});

test("GET /api/patients?search=Ali filters", async () => {
  const { GET } = await import("./app/api/patients/route.js");
  const res = await GET(makeRequest("GET", "/api/patients?search=Ali"));
  const data = await res.json();
  assert.ok(data.data.every(p => p.name.includes("Ali") || p.email.includes("Ali")));
});

test("POST /api/patients creates", async () => {
  const { POST } = await import("./app/api/patients/route.js");
  const res = await POST(makeRequest("POST", "/api/patients", { name: "Sara", age: 28 }));
  assert.equal(res.status, 201);
  const data = await res.json();
  assert.equal(data.name, "Sara");
});

test("POST /api/patients validation error", async () => {
  const { POST } = await import("./app/api/patients/route.js");
  const res = await POST(makeRequest("POST", "/api/patients", {}));
  assert.equal(res.status, 422);
  const data = await res.json();
  assert.equal(data.title, "Validation Failed");
});

test("GET /api/patients/:id returns patient", async () => {
  const { GET } = await import("./app/api/patients/[id]/route.js");
  const res = await GET(makeRequest("GET", "/api/patients/1"), { params: { id: "1" } });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).name, "Ali");
});

test("GET /api/patients/:id 404", async () => {
  const { GET } = await import("./app/api/patients/[id]/route.js");
  const res = await GET(makeRequest("GET", "/api/patients/999"), { params: { id: "999" } });
  assert.equal(res.status, 404);
});

test("PATCH /api/patients/:id updates", async () => {
  const { PATCH } = await import("./app/api/patients/[id]/route.js");
  const res = await PATCH(makeRequest("PATCH", "/api/patients/1", { age: 31 }), { params: { id: "1" } });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).age, 31);
});

test("DELETE /api/patients/:id deletes", async () => {
  const { POST } = await import("./app/api/patients/route.js");
  const { DELETE } = await import("./app/api/patients/[id]/route.js");
  const create = await POST(makeRequest("POST", "/api/patients", { name: "Temp" }));
  const { id } = await create.json();
  const res = await DELETE(makeRequest("DELETE", `/api/patients/${id}`), { params: { id: String(id) } });
  assert.equal(res.status, 204);
});
