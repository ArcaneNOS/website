export type SealBossGroup = "early" | "kertos" | "valakus" | "grenigas";

export type SealBossGuide = {
  group: SealBossGroup;
  bossName: string;
  mapName: string;
  mapId: number;
  mapPreviewUrl?: string;
  monsterVnum: number;
  position: {
    x: number;
    y: number;
  };
  spawnAfterKills: number;
  dropOnlyOwnDrops: boolean;
  drop: {
    name: string;
    quantity: number;
    chancePercent: string;
    iconUrl: string;
  };
};

export const SEAL_BOSSES = [
  {
    group: "early",
    bossName: "Mother Cuby seal boss",
    mapName: "Sunny Meadows",
    mapId: 4,
    mapPreviewUrl: "/assets/img/maps/4.png",
    monsterVnum: 589,
    position: { x: 96, y: 139 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Mother Cuby",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/1127.webp",
    },
  },
  {
    group: "early",
    bossName: "Ginseng seal boss",
    mapName: "Fernon Outpost",
    mapId: 5,
    mapPreviewUrl: "/assets/img/maps/5.png",
    monsterVnum: 591,
    position: { x: 125, y: 117 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Ginseng",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/1128.webp",
    },
  },
  {
    group: "early",
    bossName: "Dark Castra seal boss",
    mapName: "Fernon Temple 1",
    mapId: 10,
    mapPreviewUrl: "/assets/img/maps/10.png",
    monsterVnum: 590,
    position: { x: 41, y: 50 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Dark Castra",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/1129.webp",
    },
  },
  {
    group: "early",
    bossName: "Giant Black Spider seal boss",
    mapName: "Eastern Krem",
    mapId: 21,
    mapPreviewUrl: "/assets/img/maps/21.png",
    monsterVnum: 596,
    position: { x: 151, y: 186 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Giant Black Spider",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/1130.webp",
    },
  },
  {
    group: "early",
    bossName: "Massive Slade seal boss",
    mapName: "Mountain Cave 5",
    mapId: 27,
    mapPreviewUrl: "/assets/img/maps/27.png",
    monsterVnum: 597,
    position: { x: 39, y: 63 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Massive Slade",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/1131.webp",
    },
  },
  {
    group: "kertos",
    bossName: "Kertos seal guardian",
    mapName: "Kertos' Jaws",
    mapId: 205,
    monsterVnum: 1904,
    position: { x: 51, y: 151 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Kertos",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2460.webp",
    },
  },
  {
    group: "kertos",
    bossName: "Kertos seal guardian",
    mapName: "Eastern Path",
    mapId: 206,
    monsterVnum: 1904,
    position: { x: 141, y: 72 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Kertos",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2460.webp",
    },
  },
  {
    group: "kertos",
    bossName: "Kertos seal guardian",
    mapName: "Western Path",
    mapId: 207,
    monsterVnum: 1904,
    position: { x: 81, y: 132 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Kertos",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2460.webp",
    },
  },
  {
    group: "valakus",
    bossName: "Valakus seal guardian",
    mapName: "Valakus' Claws",
    mapId: 208,
    mapPreviewUrl: "/assets/img/maps/208.png",
    monsterVnum: 1905,
    position: { x: 161, y: 152 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Valakus",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2461.webp",
    },
  },
  {
    group: "valakus",
    bossName: "Valakus seal guardian",
    mapName: "Phoenix Wings",
    mapId: 209,
    monsterVnum: 1905,
    position: { x: 50, y: 19 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Valakus",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2461.webp",
    },
  },
  {
    group: "valakus",
    bossName: "Valakus seal guardian",
    mapName: "Left Wing",
    mapId: 210,
    monsterVnum: 1905,
    position: { x: 143, y: 23 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Valakus",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2461.webp",
    },
  },
  {
    group: "valakus",
    bossName: "Valakus seal guardian",
    mapName: "Right Wing",
    mapId: 211,
    monsterVnum: 1905,
    position: { x: 123, y: 34 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: true,
    drop: {
      name: "Raid Seal of Valakus",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2461.webp",
    },
  },
  {
    group: "grenigas",
    bossName: "Grenigas' Soul",
    mapName: "Katol's Street",
    mapId: 212,
    monsterVnum: 1599,
    position: { x: 132, y: 48 },
    spawnAfterKills: 60,
    dropOnlyOwnDrops: false,
    drop: {
      name: "Raid Seal of Grenigas",
      quantity: 1,
      chancePercent: "100%",
      iconUrl: "/assets/img/items/2462.webp",
    },
  },
] satisfies SealBossGuide[];

export const SEAL_GROUP_ORDER: SealBossGroup[] = ["early", "kertos", "valakus", "grenigas"];
