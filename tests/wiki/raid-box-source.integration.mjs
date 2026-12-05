import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { serverFilesRoot } from "../../scripts/lib/game-files.mjs";
import { parseRaidBoxes } from "../../scripts/lib/raid-boxes.mjs";

const source = path.join(serverFilesRoot, "random_boxes", "raid_boxes", "official_raid_boxes.yaml");
const definitions = parseRaidBoxes(await readFile(source, "utf8"));

function categoriesFor(vnum) {
  const box = definitions.find((definition) => definition.item_vnum === vnum);
  assert.ok(box, `Missing box ${vnum} in the server data`);
  return box.categories;
}

test("server dungeon boxes match the wiki's shell and equipment drops", () => {
  for (const vnum of [9877, 9878, 9879, 9880, 13758, 13759, 13760, 13761]) {
    const rewards = new Set(categoriesFor(vnum).flatMap(({ items }) => items.map((item) => item.item_vnum)));
    for (const shell of [565, 568, 571, 574, 577, 580, 583, 586]) {
      assert.ok(rewards.has(shell), `Box ${vnum} is missing shell ${shell}`);
    }
    for (const equipment of [4762, 4978, 4979, 4984, 4986]) {
      assert.ok(!rewards.has(equipment), `Box ${vnum} contains equipment ${equipment}`);
    }
  }
});

test("server Erenia and Zenas boxes match the wiki's Antique Mask odds", () => {
  for (const vnum of [9845, 13709, 9844, 13708]) {
    const category = categoriesFor(vnum).find(({ items }) => items.some((item) => item.item_vnum === 4927));
    assert.ok(category, `Box ${vnum} is missing the Antique Mask`);
    assert.equal(category.chance, 100);
    assert.equal(category.items.length, 1);
    assert.equal(category.items[0].quantity, 1);
  }
});
