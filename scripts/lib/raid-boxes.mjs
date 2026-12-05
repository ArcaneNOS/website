import { parse } from "yaml";

export function parseRaidBoxes(source) {
  const document = parse(source);
  if (!Array.isArray(document?.random_boxes)) {
    throw new Error("Raid data must contain a random_boxes list.");
  }
  return document.random_boxes;
}
