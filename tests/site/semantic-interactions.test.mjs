import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

async function* sourceFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* sourceFiles(path);
      continue;
    }

    if (/\.(ts|tsx)$/.test(entry.name)) {
      yield path;
    }
  }
}

test("interactive UI uses real links and buttons instead of placeholder semantics", async () => {
  const root = fileURLToPath(new URL("../../src", import.meta.url));
  const violations = [];

  for await (const file of sourceFiles(root)) {
    const source = await readFile(file, "utf8");

    if (source.includes('href="#"')) {
      violations.push(`${file}: href="#"`);
    }

    if (source.includes('role="button"')) {
      violations.push(`${file}: role="button"`);
    }

    if (source.includes("nativeButton={false}")) {
      violations.push(`${file}: nativeButton={false}`);
    }
  }

  assert.deepEqual(violations, []);
});
