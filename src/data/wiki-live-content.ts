export type WikiItem = {
  vnum: number;
  name: string;
  iconId?: number;
};

export type WikiIngredient = {
  item: WikiItem;
  amount: number;
};

export type WikiRecipe = {
  output: WikiItem;
  amount: number;
  additionalOutputs?: WikiIngredient[];
  materials: WikiIngredient[];
};

export type WikiRecipeGroup = {
  id: string;
  title: string;
  source: string;
  note: string;
  recipes: WikiRecipe[];
};

export type WikiEventGuide = {
  slug: "eclipse" | "sunrise";
  title: string;
  subtitle: string;
  entryNpc: string;
  minimumLevel: number;
  partySize: number;
  boostedClears: number;
  cooldown: string;
  reconnectGrace: string;
  sigil: WikiItem;
  focusOptions: string[];
  tiers: Array<{ levels: string; sigils: string }>;
  recipes: WikiRecipe[];
  boxes: Array<{
    item: WikiItem;
    guaranteed: WikiIngredient[];
    random: string;
  }>;
};

const items = {
  fairyPowder: { vnum: 30022, name: "Fairy Powder", iconId: 1843 },
  lowerSpScroll: { vnum: 1363, name: "Lower SP Protection Scroll", iconId: 1363 },
  higherSpScroll: { vnum: 1364, name: "Higher SP Protection Scroll", iconId: 1364 },
  soulRevivalStone: { vnum: 1365, name: "Soul Revival Stone", iconId: 1365 },
  soulstoneBlessing: { vnum: 1362, name: "Soulstone Blessing", iconId: 1362 },
  championAmulet: { vnum: 4262, name: "Champion Amulet", iconId: 2805 },
  sellaim: { vnum: 278, name: "Sellaim", iconId: 274 },
  woondine: { vnum: 279, name: "Woondine", iconId: 275 },
  eperial: { vnum: 280, name: "Eperial", iconId: 276 },
  turik: { vnum: 281, name: "Turik", iconId: 277 },
  sellaimEssence: { vnum: 2436, name: "Sellaim's Essence", iconId: 2842 },
  woondineEssence: { vnum: 2437, name: "Woondine's Essence", iconId: 2843 },
  eperialEssence: { vnum: 2438, name: "Eperial's Essence", iconId: 2844 },
  turikEssence: { vnum: 2439, name: "Turik's Essence", iconId: 2845 },
  elkaimEssence: { vnum: 2440, name: "Elkaim's Essence", iconId: 2846 },
  ladineEssence: { vnum: 2441, name: "Ladine's Essence", iconId: 2847 },
  rumialEssence: { vnum: 2442, name: "Rumial's Essence", iconId: 2848 },
  varikEssence: { vnum: 2443, name: "Varik's Essence", iconId: 2849 },
  elkaim: { vnum: 4129, name: "Elkaim", iconId: 987 },
  ladine: { vnum: 4130, name: "Ladine", iconId: 988 },
  rumial: { vnum: 4131, name: "Rumial", iconId: 989 },
  varik: { vnum: 4132, name: "Varik", iconId: 993 },
  angelFeather: { vnum: 2282, name: "Angel's Feather", iconId: 2282 },
  fullMoon: { vnum: 1030, name: "Full Moon Crystal", iconId: 1030 },
  greenSoul: { vnum: 2283, name: "Shining Green Soul", iconId: 2283 },
  redSoul: { vnum: 2284, name: "Shining Red Soul", iconId: 2284 },
  blueSoul: { vnum: 2285, name: "Shining Blue Soul", iconId: 2285 },
  eclipseSigil: { vnum: 31005, name: "Eclipse Sigil", iconId: 31005 },
  eclipseSmall: { vnum: 31006, name: "Small Eclipse Chest", iconId: 31006 },
  eclipseMedium: { vnum: 31007, name: "Medium Eclipse Chest", iconId: 31007 },
  eclipseLarge: { vnum: 31008, name: "Large Eclipse Chest", iconId: 31008 },
  sunriseSigil: { vnum: 31009, name: "Sunrise Sigil", iconId: 31009 },
  sunriseSpecial: { vnum: 31016, name: "Special Sunrise Chest", iconId: 31016 },
  sunriseMedium: { vnum: 31017, name: "Medium Sunrise Chest", iconId: 31017 },
  sunriseLarge: { vnum: 31018, name: "Large Sunrise Chest", iconId: 31018 },
  gillion: { vnum: 1013, name: "Gillion Stone", iconId: 1013 },
  soulGem: { vnum: 1015, name: "Soul Gem", iconId: 1015 },
  completeSoulGem: { vnum: 1016, name: "Complete Soul Gem", iconId: 1016 },
  equipmentProtection: { vnum: 1218, name: "Equipment Protection Scroll", iconId: 1218 },
  cellonEraser: { vnum: 9581, name: "Cellon Eraser", iconId: 4738 },
  earthCrystal: { vnum: 2505, name: "Earth Crystal", iconId: 2448 },
  blazingMetal: { vnum: 2506, name: "Blazing Piece of Red Metal", iconId: 2449 },
  hotFabric: { vnum: 2353, name: "Hot Fabric", iconId: 2043 },
  hotSilverThread: { vnum: 2355, name: "Hot Silver Thread", iconId: 2208 },
  hotGoldenThread: { vnum: 2356, name: "Hot Golden Thread", iconId: 2208 },
  intactDiamond: { vnum: 2901, name: "Intact Diamond", iconId: 2455 },
  brokenDiamond: { vnum: 2900, name: "Broken Diamond", iconId: 2454 },
  ancientTablet: { vnum: 2507, name: "Ancient Civilisation Tablet", iconId: 1787 },
  antiqueMask: { vnum: 4927, name: "Antique Mask", iconId: 2427 },
  antiqueFireMask: { vnum: 4928, name: "Antique Fire Mask", iconId: 2428 },
  twilightEssence: { vnum: 2434, name: "Twilight Essence", iconId: 2840 },
  abyssalEssence: { vnum: 2435, name: "Abyssal Essence", iconId: 2841 },
  fairyKingEssence: { vnum: 2444, name: "Fairy King's Essence", iconId: 2850 },
  giantGold: { vnum: 2333, name: "Giant Lump of Gold", iconId: 2647 },
  crystalBalance: { vnum: 2805, name: "Crystal of Balance", iconId: 2755 },
  unidentifiedMetal: { vnum: 2816, name: "Unidentified Metal", iconId: 2748 },
  holyBlood: { vnum: 5880, name: "Holy Blood", iconId: 2742 },
  darkEnergy: { vnum: 5881, name: "Dark Energy Stone", iconId: 2736 },
  damagedOrichalcum: { vnum: 2811, name: "Damaged Orichalcum", iconId: 2740 },
  intactOrichalcum: { vnum: 2812, name: "Intact Orichalcum", iconId: 2753 },
  silk: { vnum: 2814, name: "Silk", iconId: 2741 },
  silverThread: { vnum: 2818, name: "Silver Thread", iconId: 2754 },
  goldenThread: { vnum: 2819, name: "Golden Thread", iconId: 2758 },
  intactRelic: { vnum: 2807, name: "Intact Relic of the First Tribes", iconId: 2752 },
  bacoomHorn: { vnum: 2809, name: "Bacoom Horn", iconId: 2738 },
  bacoomTail: { vnum: 2810, name: "Bacoom Tail", iconId: 2737 },
  soulInnocence: { vnum: 2815, name: "Soul of Innocence", iconId: 2743 },
  unknownSanctuary: { vnum: 2817, name: "Unknown Sanctuary", iconId: 2749 },
} satisfies Record<string, WikiItem>;

const material = (item: WikiItem, amount: number): WikiIngredient => ({ item, amount });
const recipe = (output: WikiItem, materials: WikiIngredient[], amount = 1, additionalOutputs?: WikiIngredient[]): WikiRecipe => ({ output, amount, materials, additionalOutputs });

export const FAIRY_POWDER_RECIPES: WikiRecipe[] = [
  recipe(items.lowerSpScroll, [material(items.fairyPowder, 10)]),
  recipe(items.higherSpScroll, [material(items.fairyPowder, 10)]),
  recipe(items.soulRevivalStone, [material(items.fairyPowder, 40)]),
  recipe(items.soulstoneBlessing, [material(items.fairyPowder, 30)]),
  recipe(items.championAmulet, [material(items.fairyPowder, 50)]),
  recipe(items.sellaim, [material(items.fairyPowder, 10), material(items.sellaimEssence, 10)]),
  recipe(items.woondine, [material(items.fairyPowder, 10), material(items.woondineEssence, 10)]),
  recipe(items.turik, [material(items.fairyPowder, 10), material(items.turikEssence, 10)]),
  recipe(items.eperial, [material(items.fairyPowder, 10), material(items.eperialEssence, 10)]),
  recipe(items.elkaimEssence, [material(items.fairyPowder, 10), material(items.sellaimEssence, 10)]),
  recipe(items.ladineEssence, [material(items.fairyPowder, 10), material(items.woondineEssence, 10)]),
  recipe(items.varikEssence, [material(items.fairyPowder, 10), material(items.turikEssence, 10)]),
  recipe(items.rumialEssence, [material(items.fairyPowder, 10), material(items.eperialEssence, 10)]),
  recipe(items.rumial, [material(items.fairyPowder, 20), material(items.rumialEssence, 10)]),
  recipe(items.varik, [material(items.fairyPowder, 20), material(items.varikEssence, 10)]),
  recipe(items.ladine, [material(items.fairyPowder, 20), material(items.ladineEssence, 10)]),
  recipe(items.elkaim, [material(items.fairyPowder, 20), material(items.elkaimEssence, 10)]),
];

const eclipseRecipes = [
  recipe(items.angelFeather, [material(items.eclipseSigil, 10)], 20),
  recipe(items.fullMoon, [material(items.eclipseSigil, 10)], 8),
  recipe(items.greenSoul, [material(items.eclipseSigil, 10)], 8),
  recipe(items.redSoul, [material(items.eclipseSigil, 10)], 8),
  recipe(items.blueSoul, [material(items.eclipseSigil, 10)], 8),
  recipe(items.eclipseSmall, [material(items.eclipseSigil, 30)]),
  recipe(items.eclipseMedium, [material(items.eclipseSigil, 60)]),
  recipe(items.eclipseLarge, [material(items.eclipseSigil, 100)]),
];

const sunriseRecipes = [
  recipe(items.gillion, [material(items.sunriseSigil, 10)], 20),
  recipe(items.completeSoulGem, [material(items.sunriseSigil, 10)], 8, [material(items.soulGem, 8)]),
  recipe({ vnum: 1017, name: "Random Cellon level 1-8", iconId: 1017 }, [material(items.sunriseSigil, 10)], 8),
  recipe(items.sunriseSpecial, [material(items.sunriseSigil, 30)]),
  recipe(items.sunriseMedium, [material(items.sunriseSigil, 60)]),
  recipe(items.sunriseLarge, [material(items.sunriseSigil, 100)]),
];

export const WIKI_EVENTS: WikiEventGuide[] = [
  {
    slug: "eclipse",
    title: "Eclipse Event",
    subtitle: "A three-player Specialist material route with four phases, selectable reward focus, and sigil crafting.",
    entryNpc: "Eclipse Guide",
    minimumLevel: 45,
    partySize: 3,
    boostedClears: 3,
    cooldown: "5 minutes",
    reconnectGrace: "90 seconds",
    sigil: items.eclipseSigil,
    focusOptions: ["Full Moon", "Angel's Feather", "Green Soul", "Red Soul", "Blue Soul", "Balanced"],
    tiers: [
      { levels: "45-59", sigils: "5-7" },
      { levels: "60-69", sigils: "7-9" },
      { levels: "70-79", sigils: "10-13" },
      { levels: "80-89", sigils: "13-17" },
      { levels: "90-99", sigils: "16-21" },
      { levels: "99+H1", sigils: "20-26" },
    ],
    recipes: eclipseRecipes,
    boxes: [
      { item: items.eclipseSmall, guaranteed: [material(items.angelFeather, 20), material(items.fullMoon, 8)], random: "One Shining Green, Red, or Blue Soul x8" },
      { item: items.eclipseMedium, guaranteed: [material(items.angelFeather, 50), material(items.fullMoon, 20)], random: "One Shining Green, Red, or Blue Soul x20" },
      { item: items.eclipseLarge, guaranteed: [material(items.angelFeather, 100), material(items.fullMoon, 40), material(items.lowerSpScroll, 12), material(items.higherSpScroll, 12)], random: "One Shining Green, Red, or Blue Soul x40" },
    ],
  },
  {
    slug: "sunrise",
    title: "Sunrise Event",
    subtitle: "A three-player upgrade-material route with four phases, selectable reward focus, and sigil crafting.",
    entryNpc: "Sunrise Guide",
    minimumLevel: 56,
    partySize: 3,
    boostedClears: 3,
    cooldown: "5 minutes",
    reconnectGrace: "90 seconds",
    sigil: items.sunriseSigil,
    focusOptions: ["Gillion Stones", "Cellons level 1-4", "Cellons level 5-8", "Soul Gems", "Balanced"],
    tiers: [
      { levels: "56-59", sigils: "1-2" },
      { levels: "60-69", sigils: "1-3" },
      { levels: "70-79", sigils: "2-4" },
      { levels: "80-89", sigils: "3-5" },
      { levels: "90-99", sigils: "4-5" },
      { levels: "99+H1", sigils: "5-7" },
    ],
    recipes: sunriseRecipes,
    boxes: [
      { item: items.sunriseSpecial, guaranteed: [material(items.gillion, 20), material(items.soulGem, 8), material(items.completeSoulGem, 8)], random: "One Cellon level 1-6 x8" },
      { item: items.sunriseMedium, guaranteed: [material(items.gillion, 50), material(items.soulGem, 20), material(items.completeSoulGem, 20), material(items.equipmentProtection, 4)], random: "One Cellon level 4-7 x20" },
      { item: items.sunriseLarge, guaranteed: [material(items.gillion, 100), material(items.soulGem, 40), material(items.completeSoulGem, 40), material(items.equipmentProtection, 8), material(items.cellonEraser, 1)], random: "One Cellon level 6-8 x30" },
    ],
  },
];

export const MASK_RECIPES: WikiRecipe[] = [
  recipe(items.antiqueMask, [
    material(items.earthCrystal, 10),
    material(items.blazingMetal, 10),
    material(items.hotFabric, 50),
    material(items.hotSilverThread, 50),
    material(items.intactDiamond, 20),
    material(items.brokenDiamond, 30),
  ]),
  recipe(items.antiqueFireMask, [
    material(items.earthCrystal, 10),
    material(items.blazingMetal, 8),
    material(items.hotFabric, 90),
    material(items.hotGoldenThread, 60),
    material(items.ancientTablet, 1),
  ]),
];

const fairyForVariant: Record<string, WikiItem> = {
  Fire: items.elkaim,
  Water: items.ladine,
  Light: items.rumial,
  Shadow: items.varik,
};

function elementalRecipes(
  names: Record<string, WikiItem>,
  essence: WikiItem,
  extra: WikiIngredient[],
): WikiRecipe[] {
  return Object.entries(names).map(([element, output]) =>
    recipe(output, [material(essence, 3), ...extra, material(fairyForVariant[element], 1)]),
  );
}

const zenasForms = {
  Fire: { vnum: 4705, name: "Zenas (Fire)", iconId: 4803 },
  Water: { vnum: 4706, name: "Zenas (Water)", iconId: 4802 },
  Light: { vnum: 4707, name: "Zenas (Light)", iconId: 4804 },
  Shadow: { vnum: 4708, name: "Zenas (Shadow)", iconId: 4805 },
};
const ereniaForms = {
  Fire: { vnum: 4709, name: "Erenia (Fire)", iconId: 4801 },
  Water: { vnum: 4710, name: "Erenia (Water)", iconId: 4798 },
  Light: { vnum: 4711, name: "Erenia (Light)", iconId: 4799 },
  Shadow: { vnum: 4712, name: "Erenia (Shadow)", iconId: 4800 },
};
const fernonForms = {
  Fire: { vnum: 4713, name: "Fernon (Fire)", iconId: 4807 },
  Water: { vnum: 4714, name: "Fernon (Water)", iconId: 4806 },
  Light: { vnum: 4715, name: "Fernon (Light)", iconId: 4808 },
  Shadow: { vnum: 4716, name: "Fernon (Shadow)", iconId: 4809 },
};

export const A61_CRAFTING_GROUPS: WikiRecipeGroup[] = [
  {
    id: "awakened-zenas",
    title: "Awakened Zenas forms",
    source: "Awakened Zenas Egg (item 5875)",
    note: "The producer egg is consumed when you craft the selected elemental form.",
    recipes: elementalRecipes(zenasForms, items.twilightEssence, [material(items.giantGold, 5)]),
  },
  {
    id: "awakened-erenia",
    title: "Awakened Erenia forms",
    source: "Awakened Erenia Egg (item 5876)",
    note: "The producer egg is consumed when you craft the selected elemental form.",
    recipes: elementalRecipes(ereniaForms, items.abyssalEssence, [material(items.giantGold, 5)]),
  },
  {
    id: "awakened-fernon",
    title: "Awakened Fernon forms",
    source: "Awakened Fernon Egg (item 5877)",
    note: "Each form also needs 60 feathers from Zenas and Erenia wings.",
    recipes: elementalRecipes(fernonForms, items.fairyKingEssence, [
      material({ vnum: 13699, name: "Feather from Erenia's Wing (Limited)", iconId: 4576 }, 60),
      material({ vnum: 13698, name: "Feather from Zena's Wing (Limited)", iconId: 4575 }, 60),
      material(items.giantGold, 10),
    ]),
  },
  {
    id: "ancelloan-accessories",
    title: "Ancelloan accessories",
    source: "Ancelloan's Accessory Production Scroll (item 5884)",
    note: "The production scroll is consumed on craft.",
    recipes: [
      recipe({ vnum: 4975, name: "Erenia's Crafted Horn", iconId: 2791 }, [material(items.crystalBalance, 50), material(items.unidentifiedMetal, 50), material(items.darkEnergy, 50), material(items.damagedOrichalcum, 50), material(items.bacoomHorn, 50), material(items.bacoomTail, 50), material(items.intactRelic, 30)]),
      recipe({ vnum: 4755, name: "Zenas' Divine Ring", iconId: 4049 }, [material(items.crystalBalance, 50), material(items.unidentifiedMetal, 50), material(items.holyBlood, 50), material(items.damagedOrichalcum, 50), material(items.soulInnocence, 50), material(items.unknownSanctuary, 50), material(items.intactRelic, 30)]),
    ],
  },
  {
    id: "ancelloan-weapons",
    title: "Ancelloan weapons",
    source: "Ancelloan's Weapon Production Scroll (item 5885)",
    note: "The source Act 5 weapon is consumed. Heavenly crafts use Holy Blood; Hellord crafts use Dark Energy Stone.",
    recipes: [
      recipe({ vnum: 4735, name: "Sealed Goddess Fist", iconId: 4025 }, [material({ vnum: 4732, name: "Fire Golem Gauntlet", iconId: 4022 }, 1), material(items.crystalBalance, 85), material(items.unidentifiedMetal, 60), material(items.holyBlood, 75), material(items.darkEnergy, 75), material(items.intactOrichalcum, 40)]),
      recipe({ vnum: 4958, name: "Sealed Heavenly Sword", iconId: 2759 }, [material({ vnum: 4901, name: "Valakus' Fire Sword", iconId: 2406 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.holyBlood, 70), material(items.intactOrichalcum, 35)]),
      recipe({ vnum: 4959, name: "Sealed Heavenly Staff", iconId: 2760 }, [material({ vnum: 4907, name: "Katol's Wand", iconId: 2408 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.holyBlood, 70), material(items.intactOrichalcum, 35)]),
      recipe({ vnum: 4960, name: "Sealed Heavenly Bow", iconId: 2761 }, [material({ vnum: 4904, name: "Grail's Wings", iconId: 2407 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.holyBlood, 70), material(items.intactOrichalcum, 35)]),
      recipe({ vnum: 4964, name: "Sealed Hellord Sword", iconId: 2767 }, [material({ vnum: 4901, name: "Valakus' Fire Sword", iconId: 2406 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.darkEnergy, 70), material(items.intactOrichalcum, 35)]),
      recipe({ vnum: 4965, name: "Sealed Hellord Wand", iconId: 2768 }, [material({ vnum: 4907, name: "Katol's Wand", iconId: 2408 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.darkEnergy, 70), material(items.intactOrichalcum, 35)]),
      recipe({ vnum: 4966, name: "Sealed Hellord Bow", iconId: 2769 }, [material({ vnum: 4904, name: "Grail's Wings", iconId: 2407 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 60), material(items.darkEnergy, 70), material(items.intactOrichalcum, 35)]),
    ],
  },
  {
    id: "ancelloan-armour",
    title: "Ancelloan armour",
    source: "Ancelloan's Armour Production Scroll (item 5887)",
    note: "The source Act 5 armour is consumed. Check every material before committing it.",
    recipes: [
      recipe({ vnum: 4753, name: "Rumial's Holiness", iconId: 4040 }, [material({ vnum: 4751, name: "Lord Cuarry's Armour", iconId: 4038 }, 1), material(items.crystalBalance, 77), material(items.unidentifiedMetal, 25), material(items.holyBlood, 77), material(items.silk, 77), material(items.silverThread, 30), material(items.goldenThread, 10), material(items.damagedOrichalcum, 40)]),
      recipe({ vnum: 4949, name: "Sealed Heavy Heavenly Armour", iconId: 2774 }, [material({ vnum: 4919, name: "Katol's Steel Chest Armour", iconId: 2419 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 40), material(items.holyBlood, 10), material(items.silverThread, 20), material(items.goldenThread, 10), material(items.damagedOrichalcum, 70)]),
      recipe({ vnum: 4950, name: "Sealed Heavenly Robe", iconId: 2775 }, [material({ vnum: 4925, name: "Gleaming Grail's Robe", iconId: 2425 }, 1), material(items.crystalBalance, 60), material(items.unidentifiedMetal, 15), material(items.holyBlood, 10), material(items.silk, 70), material(items.silverThread, 10), material(items.goldenThread, 20)]),
      recipe({ vnum: 4951, name: "Sealed Heavenly Leather Armour", iconId: 2776 }, [material({ vnum: 4922, name: "Kertos' Leather Chest Armour", iconId: 2422 }, 1), material(items.crystalBalance, 70), material(items.unidentifiedMetal, 30), material(items.holyBlood, 70), material(items.silk, 35), material(items.silverThread, 15), material(items.goldenThread, 15), material(items.damagedOrichalcum, 35)]),
      recipe({ vnum: 4952, name: "Sealed Hellord Heavy Armour", iconId: 2777 }, [material({ vnum: 4919, name: "Katol's Steel Chest Armour", iconId: 2419 }, 1), material(items.crystalBalance, 80), material(items.unidentifiedMetal, 40), material(items.darkEnergy, 10), material(items.silverThread, 20), material(items.goldenThread, 10), material(items.damagedOrichalcum, 90)]),
      recipe({ vnum: 4953, name: "Sealed Hellord Robe", iconId: 2778 }, [material({ vnum: 4925, name: "Gleaming Grail's Robe", iconId: 2425 }, 1), material(items.crystalBalance, 60), material(items.unidentifiedMetal, 15), material(items.darkEnergy, 10), material(items.silk, 70), material(items.silverThread, 10), material(items.goldenThread, 20)]),
      recipe({ vnum: 4954, name: "Sealed Hellord Leather Armour", iconId: 2779 }, [material({ vnum: 4922, name: "Kertos' Leather Chest Armour", iconId: 2422 }, 1), material(items.crystalBalance, 70), material(items.unidentifiedMetal, 30), material(items.darkEnergy, 70), material(items.silk, 35), material(items.silverThread, 15), material(items.goldenThread, 15), material(items.damagedOrichalcum, 35)]),
    ],
  },
];

export type A61DailyQuest = {
  id: number;
  npc: string;
  title: string;
  level?: number;
  objective: string;
  rewards: string[];
};

export const A61_DAILY_QUESTS: A61DailyQuest[] = [
  { id: 7500, npc: "Time-Space Research Crusader", title: "Medical Tests & Exams Time-Space", level: 88, objective: "Defeat 5 enemies in the Time-Space.", rewards: ["3,000 reputation"] },
  { id: 7501, npc: "Time-Space Research Crusader", title: "Time-Space Explorer", objective: "Defeat 7 enemies in the Time-Space.", rewards: ["5,000 reputation"] },
  { id: 7502, npc: "Time-Space Research Crusader", title: "Time-Space Conqueror", objective: "Defeat 10 enemies in the Time-Space.", rewards: ["10,000 reputation"] },
  { id: 7503, npc: "Felice (Alchemist)", title: "Time-Space Researcher (1)", level: 88, objective: "Deliver 15 Time-Space Fragments to Felice.", rewards: ["1,280,000 EXP", "Mystic Heaven Supply Ticket x1", "Godly Magic Crystal x20"] },
  { id: 7504, npc: "Felice (Alchemist)", title: "Time-Space Researcher (2)", objective: "Deliver 5 Time-Space Essences to Felice.", rewards: ["1,280,000 EXP", "Dark Magic Crystal x10"] },
  { id: 7505, npc: "Felice (Alchemist)", title: "Time-Space Researcher (3)", objective: "Deliver 3 Time-Space Crystal Essences to Felice.", rewards: ["Mystic Heaven Supply Ticket x3", "1,280,000 EXP", "10,000 reputation", "Earth Crystal x3"] },
  { id: 7516, npc: "Panuel", title: "Chill Out!", level: 88, objective: "Complete Zenas' Raid once.", rewards: ["Mystic Heaven Supply Ticket x5"] },
  { id: 7517, npc: "Eligos", title: "Hysteria", level: 88, objective: "Complete Erenia's Raid once.", rewards: ["Hellord Supply Ticket x5"] },
  { id: 7530, npc: "Astaroth", title: "Defeat the Guardians!", level: 88, objective: "Defeat 5 Sentinels in Mystic Heaven.", rewards: ["Hellord Supply Ticket x1"] },
  { id: 7531, npc: "Astaroth", title: "Defeat Rozhanik!", objective: "Defeat 5 Rozhanik in Mystic Heaven.", rewards: ["Hellord Supply Ticket x1", "Dark Crystal x10"] },
  { id: 7532, npc: "Astaroth", title: "Defeat Esther!", objective: "Defeat 5 Esther in Mystic Heaven.", rewards: ["Hellord Supply Ticket x1", "Silk x2"] },
  { id: 7533, npc: "Astaroth", title: "Defeat Lazekiel!", objective: "Defeat 5 Lazekiel in Mystic Heaven.", rewards: ["Hellord Supply Ticket x1", "Golden Thread x3"] },
  { id: 7534, npc: "Astaroth", title: "Defeat Mysticaron!", objective: "Defeat 5 Mysticaron in Mystic Heaven.", rewards: ["Hellord Supply Ticket x1", "Hot Leather x80"] },
  { id: 7535, npc: "Astaroth", title: "Defeat Zealots!", objective: "Defeat 5 Zealots in Mystic Heaven.", rewards: ["Hellord Supply Ticket x2", "Hot Wood x80"] },
  { id: 7536, npc: "Kirel", title: "Defeat Ghastly Spearmen!", level: 88, objective: "Defeat 5 Ghastly Spearmen in Hellord.", rewards: ["Mystic Heaven Supply Ticket x1", "Blazing Piece of Red Metal x5"] },
  { id: 7537, npc: "Kirel", title: "Defeat Tallion!", objective: "Defeat 5 Tallion in Hellord.", rewards: ["Mystic Heaven Supply Ticket x1"] },
  { id: 7538, npc: "Kirel", title: "Defeat Rement!", objective: "Defeat 5 Rement in Hellord.", rewards: ["Mystic Heaven Supply Ticket x1", "Hot Lump of Metal x80"] },
  { id: 7539, npc: "Kirel", title: "Defeat Ismatte!", objective: "Defeat 5 Ismatte in Hellord.", rewards: ["Mystic Heaven Supply Ticket x1", "Silver Thread x5"] },
  { id: 7540, npc: "Kirel", title: "Defeat Bacoom!", objective: "Defeat 5 Bacooms in Hellord.", rewards: ["Mystic Heaven Supply Ticket x2", "Hot Fabric x70"] },
];

export const COMPANION_CHANGES = [
  { title: "Aegir's Guardian", body: "While Aegir is your active partner, damage taken is reduced by 10% and EXP gained is increased by 10%." },
  { title: "Catch-up EXP", body: "The multiplier is 1 + ((player level - companion level - 1) x 5), capped at 80x. It applies on top of the current companion EXP value." },
  { title: "Act 5 and Act 6.1 survivability", body: "Monsters deal 20% less damage to pets and partners in Act 5.1, Act 5.2, and Act 6.1." },
  { title: "Tame Raccoon Bird", body: "Its blessing is active and its HP follows the official curve: 30,873 HP at level 90 and 36,830 HP at level 99." },
  { title: "Partner equipment", body: "Shelled player equipment can be converted to partner equipment. The shell is erased, while partner weapon and armour effects apply correctly after conversion." },
  { title: "Partners without an SP", body: "Base partner skills appear on the owner's skill bar and can be cast directly from there." },
] as const;

export const ARENA_TALENTS = {
  schedule: "Channel 1, 13:00-22:00 server time",
  minimum1v1: "Champion level 10",
  daily1v1Limit: "10 rewarded wins",
  format: "Up to 3 rounds, 5 minutes each; first to 5 kills wins a round",
  matchBands: "Levels 30-50, 51-80, and 81-99",
  balanceRule: "Matching classes receive the weaker balance buff; different classes receive the stronger buff.",
  leavingPenalty: "1 hour",
  ratings: ["Bronze 200", "Silver 400", "Gold 600", "Platinum 800"],
  rewards: [
    ["Unranked 1v1 winner", "200,000 gold; Master's Gold Coin x1"],
    ["Ranked 1v1 winner", "1,200 reputation; 60,000 gold; Master's Gold Coin x1"],
    ["Ranked 1v1 loser", "500 reputation; 30,000 gold"],
    ["Unranked 3v3 winner", "1,500 reputation; 100,000 gold; Gold Medal x5"],
    ["Unranked 3v3 loser", "600 reputation; 30,000 gold; Silver Medal x3"],
    ["Ranked 3v3 winner", "2,000 reputation; 200,000 gold; Gold Medal x10"],
    ["Ranked 3v3 loser", "800 reputation; 70,000 gold; Silver Medal x4"],
    ["Arena Booster", "100,000 EXP; 100,000 gold; Gold Medal x1"],
  ],
  crafts: [
    ["Silver Medal x3", "Attack Potion (TA) x2"],
    ["Silver Medal x3", "Defence Potion (TA) x2"],
    ["Silver Medal x3", "Energy Potion (TA) x2"],
    ["Silver Medal x3", "Specialist Point Potion x2"],
    ["Gold Medal x2", "Ancelloan's Blessing x1"],
    ["Gold Medal x2", "Fairy Booster x1"],
    ["Gold Medal x2", "Point Initialisation Potion x1"],
    ["Gold Medal x15", "Golden Arena Chest x1"],
    ["Mithril Medal x90", "Mithril Medal Chest x1"],
    ["Master's Gold Coin x100", "Death Reaper title"],
  ],
  boxes: [
    ["Golden Arena Chest", "One random completion gem or Arena Booster. 90% pool gives gems x5 or booster x1; 10% pool gives gems x10 or booster x2."],
    ["Mithril Medal Chest", "90%: Sellaim, Woondine, Turik, or Eperial Essence x1. 10%: Elkaim, Ladine, Varik, or Rumial Essence x1."],
  ],
} as const;

export const ALL_LIVE_RECIPE_GROUPS: WikiRecipeGroup[] = [
  {
    id: "fairy-powder",
    title: "Fairy Powder crafting",
    source: "Amelia Glacia (NPC 566)",
    note: "Fairy Powder has a 5% drop chance from Act 4 monsters.",
    recipes: FAIRY_POWDER_RECIPES,
  },
  ...A61_CRAFTING_GROUPS,
  {
    id: "changed-masks",
    title: "Changed mask crafting",
    source: "Charred Mask Parchment (item 5900)",
    note: "The parchment is the producer item for both mask recipes.",
    recipes: MASK_RECIPES,
  },
  ...WIKI_EVENTS.map((event) => ({
    id: `${event.slug}-sigils`,
    title: `${event.title} sigil crafting`,
    source: `${event.sigil.name} exchange`,
    note: `Earn ${event.sigil.name} from boosted clears and exchange them for materials or chests.`,
    recipes: event.recipes,
  })),
];
