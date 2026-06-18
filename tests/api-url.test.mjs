import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const projectRoot = path.resolve(fileURLToPath(import.meta.url), "..", "..");
const apiModulePath = path.join(projectRoot, "src", "lib", "api.ts");

function loadApiModule(apiUrl) {
  const source = readFileSync(apiModulePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: apiModulePath,
  });

  const cjsModule = { exports: {} };
  const sandbox = {
    module: cjsModule,
    exports: cjsModule.exports,
    process: {
      env: apiUrl === undefined ? {} : { API_URL: apiUrl },
    },
    URL,
    fetch,
    Headers,
    AbortSignal,
    Error,
  };

  vm.runInNewContext(outputText, sandbox, { filename: apiModulePath });
  return cjsModule.exports;
}

test("uses the HTTPS Arcane API by default", () => {
  assert.equal(loadApiModule().API_URL, "https://api.arcanegn.com");
});

test("requires API_URL overrides to use HTTPS", () => {
  assert.throws(
    () => loadApiModule("http://localhost:5000"),
    /API_URL must use HTTPS/,
  );
});

test("normalizes trailing slashes on HTTPS API_URL overrides", () => {
  assert.equal(
    loadApiModule("https://api.arcanegn.com/").API_URL,
    "https://api.arcanegn.com",
  );
});
