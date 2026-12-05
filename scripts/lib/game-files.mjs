import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
export const clientFilesRoot = process.env.ARCANE_CLIENT_FILES || path.resolve(repoRoot, "../client-files");
export const serverFilesRoot = process.env.ARCANE_SERVER_FILES || path.resolve(repoRoot, "../server-files");
const decoder = new TextDecoder("windows-1252");

export function readGameText(filePath) {
  return decoder.decode(readFileSync(filePath));
}

export function loadTranslations(filePath, clean, trimLines = false) {
  const entries = new Map();
  for (const raw of readGameText(filePath).split(/\r\n|\n|\r/)) {
    const line = trimLines ? raw.trim() : raw;
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^(\S+)\s+(.+)$/);
    if (match) entries.set(match[1], clean(match[2]));
  }
  return entries;
}

export function translated(entries, key, fallback) {
  return !key || key === "-1" ? fallback : entries.get(key) ?? fallback;
}
