import { access, readdir } from "fs/promises";
import { constants } from "fs";
import { join } from "path";

const ASSETS_DIR = join(import.meta.dirname, "..", "public", "assets");
const REQUIRED_FILES = [
  "logo.png",
  "main-logo.png",
  "bg-blue.png",
  "icon-settings.svg",
  "icon-signup.svg",
  "icon-support.svg",
];

console.log("Assets are committed locally in public/assets.");
console.log("No external Figma or CDN download step is required.\n");

let missing = 0;

for (const file of REQUIRED_FILES) {
  try {
    await access(join(ASSETS_DIR, file), constants.F_OK);
    console.log(`OK: ${file}`);
  } catch {
    console.error(`MISSING: ${file}`);
    missing++;
  }
}

const topLevelAssets = await readdir(ASSETS_DIR);
console.log(`\nAsset entries found: ${topLevelAssets.length}`);

if (missing > 0) {
  console.error(`Missing ${missing} required asset file(s).`);
  process.exitCode = 1;
}
