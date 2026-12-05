import assert from "node:assert/strict";
import test from "node:test";
import { parseBackendUrl } from "../../src/lib/http/backend-url.ts";

test("the backend must be configured", () => {
  for (const value of [undefined, "", "   "]) {
    assert.throws(() => parseBackendUrl(value), /Set API_URL/);
  }
});

test("the backend accepts only HTTPS origins with an optional base path", () => {
  for (const value of [
    "http://example.test",
    "https://user@example.test",
    "https://example.test/?page=1",
    "https://example.test/#section",
  ]) {
    assert.throws(() => parseBackendUrl(value), /API_URL must use HTTPS/);
  }
});

test("the configured backend keeps its port and base path", () => {
  assert.equal(parseBackendUrl(" https://example.test:8443/api/v1/// "), "https://example.test:8443/api/v1");
  assert.equal(parseBackendUrl("https://example.test/"), "https://example.test");
});
