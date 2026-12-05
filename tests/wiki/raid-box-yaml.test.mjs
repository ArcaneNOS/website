import assert from "node:assert/strict";
import test from "node:test";
import { parseRaidBoxes } from "../../scripts/lib/raid-boxes.mjs";

test("the generator reads rewards shared through YAML anchors and inline comments", () => {
  const boxes = parseRaidBoxes(`
random_boxes:
  - item_vnum: 1 # Normal
    categories:
      - chance: 100
        items: &rewards
          - item_vnum: 5
            quantity: 2
  - item_vnum: 2 # Legendary
    categories:
      - chance: 100
        items: *rewards
`);
  assert.deepEqual(boxes.map((box) => box.item_vnum), [1, 2]);
  for (const box of boxes) {
    assert.deepEqual(box.categories[0].items, [{ item_vnum: 5, quantity: 2 }]);
  }
});

test("a missing raid list produces an actionable error", () => {
  assert.throws(() => parseRaidBoxes("random_boxes: null"), /random_boxes list/);
});
