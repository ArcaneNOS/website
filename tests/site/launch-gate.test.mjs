import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));

async function pathExists(path) {
  try {
    await readdir(join(root, path));
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") {
      return false;
    }

    throw error;
  }
}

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

test("coming soon launch gate files are removed", async () => {
  assert.equal(await pathExists("src/app/coming-soon"), false);
  assert.equal(await pathExists("src/components/coming-soon"), false);
  assert.equal(await pathExists("src/lib/launch-gate.ts"), false);
  assert.equal(await pathExists("src/lib/launch-gate-server.ts"), false);
});

test("middleware no longer redirects or locks requests for launch", async () => {
  const source = await readFile(join(root, "src/middleware.ts"), "utf8");

  assert.doesNotMatch(source, /launch-gate/);
  assert.doesNotMatch(source, /COMING_SOON_PATH/);
  assert.doesNotMatch(source, /isLaunchLocked/);
  assert.doesNotMatch(source, /locked:\s*true/);
  assert.doesNotMatch(source, /status:\s*423/);
  assert.doesNotMatch(source, /\/\(\(\?!_next\|assets\|favicon/);
});

test("pages and API routes no longer import launch gate helpers", async () => {
  const violations = [];

  for await (const file of sourceFiles(join(root, "src"))) {
    const source = await readFile(file, "utf8");

    if (/launch-gate|requireLaunchUnlocked|launchLockedResponse|isLaunchLocked/.test(source)) {
      violations.push(relative(root, file));
    }
  }

  assert.deepEqual(violations, []);
});
