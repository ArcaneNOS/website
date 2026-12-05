import assert from "node:assert/strict";
import test from "node:test";
import { requestJson } from "../../src/lib/http/client.ts";

test("JSON requests send a body only when the caller provides one", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (path, options) => {
    calls.push({ path, options });
    return Response.json({ success: true });
  });
  assert.deepEqual(await requestJson("/api/account"), { success: true });
  await requestJson("/api/cart", { method: "PUT", body: { quantity: 2 } });
  assert.equal(calls[0].options.method, "GET");
  assert.equal(calls[0].options.body, undefined);
  assert.equal(calls[1].path, "/api/cart");
  assert.equal(calls[1].options.method, "PUT");
  assert.equal(calls[1].options.headers["Content-Type"], "application/json");
  assert.equal(calls[1].options.body, '{"quantity":2}');
});

test("forms can read validation details and other callers can request a thrown error", async (t) => {
  const validation = { success: false, error: "Quantity unavailable" };
  t.mock.method(globalThis, "fetch", async () => Response.json(validation, { status: 422 }));
  assert.deepEqual(await requestJson("/api/cart"), validation);
  await assert.rejects(requestJson("/api/cart", { errorMessage: "Cart request failed" }), /Cart request failed: 422/);
});
