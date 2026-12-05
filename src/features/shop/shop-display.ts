export const DEFAULT_SHOP_CATALOG_LIMIT = 100;

type ShopDisplayItem = {
  id: number;
  vnum: number;
  name: string;
  quantity: number;
  sortOrder: number;
  isFeatured: boolean;
};

export type ShopRecommendationLabelKey =
  | "recommendedBestValue"
  | "recommendedProgression"
  | "recommendedUtility"
  | "recommendedPetHelp";

interface ShopRecommendation {
  rank: number;
  labelKey: ShopRecommendationLabelKey;
}

type ShopDescriptionLineOptions = {
  hiddenLines?: readonly string[];
  preserveMetadataSections?: boolean;
};

const metadataSectionPattern = /^\[([^\]]+)\]$/;

const recommendedVnumRanks = new Map<number, ShopRecommendation>([
  [30091, { rank: 0, labelKey: "recommendedBestValue" }],
  [30092, { rank: 1, labelKey: "recommendedBestValue" }],
  [9283, { rank: 5, labelKey: "recommendedBestValue" }],
  [31114, { rank: 6, labelKey: "recommendedUtility" }],
  [31115, { rank: 7, labelKey: "recommendedUtility" }],
  [31116, { rank: 8, labelKey: "recommendedUtility" }],
  [31117, { rank: 9, labelKey: "recommendedUtility" }],
  [31110, { rank: 10, labelKey: "recommendedUtility" }],
  [31111, { rank: 11, labelKey: "recommendedUtility" }],
  [31112, { rank: 12, labelKey: "recommendedUtility" }],
  [31113, { rank: 13, labelKey: "recommendedUtility" }],
  [30089, { rank: 20, labelKey: "recommendedBestValue" }],
  [30087, { rank: 21, labelKey: "recommendedBestValue" }],
  [30088, { rank: 22, labelKey: "recommendedBestValue" }],
  [5797, { rank: 30, labelKey: "recommendedUtility" }],
  [13757, { rank: 31, labelKey: "recommendedUtility" }],
  [13446, { rank: 32, labelKey: "recommendedUtility" }],
  [5060, { rank: 33, labelKey: "recommendedUtility" }],
  [5061, { rank: 34, labelKey: "recommendedUtility" }],
  [5839, { rank: 35, labelKey: "recommendedUtility" }],
  [5838, { rank: 36, labelKey: "recommendedUtility" }],
  [1218, { rank: 40, labelKey: "recommendedProgression" }],
  [1219, { rank: 41, labelKey: "recommendedProgression" }],
  [1363, { rank: 42, labelKey: "recommendedProgression" }],
  [1364, { rank: 43, labelKey: "recommendedProgression" }],
  [282, { rank: 44, labelKey: "recommendedProgression" }],
  [283, { rank: 45, labelKey: "recommendedProgression" }],
  [284, { rank: 46, labelKey: "recommendedProgression" }],
  [4264, { rank: 47, labelKey: "recommendedProgression" }],
  [4262, { rank: 48, labelKey: "recommendedProgression" }],
  [1286, { rank: 49, labelKey: "recommendedProgression" }],
  [1285, { rank: 50, labelKey: "recommendedProgression" }],
  [1362, { rank: 51, labelKey: "recommendedProgression" }],
  [5741, { rank: 52, labelKey: "recommendedProgression" }],
  [5740, { rank: 53, labelKey: "recommendedProgression" }],
  [5676, { rank: 60, labelKey: "recommendedPetHelp" }],
  [5677, { rank: 61, labelKey: "recommendedPetHelp" }],
  [5130, { rank: 62, labelKey: "recommendedPetHelp" }],
  [5856, { rank: 63, labelKey: "recommendedPetHelp" }],
  [5932, { rank: 64, labelKey: "recommendedPetHelp" }],
  [5931, { rank: 65, labelKey: "recommendedPetHelp" }],
  [286, { rank: 66, labelKey: "recommendedPetHelp" }],
  [285, { rank: 67, labelKey: "recommendedPetHelp" }],
]);

const recommendedNameRanks: Array<[RegExp, ShopRecommendation]> = [
  [/\bpremium\b.*\bbattle\s*pass\b/i, { rank: 0, labelKey: "recommendedBestValue" }],
  [/\bauto[-\s]?loot\b/i, { rank: 6, labelKey: "recommendedBestValue" }],
  [/\binventory\b.*\b(permanent|expansion)\b/i, { rank: 10, labelKey: "recommendedUtility" }],
  [/\bwarehouse\b/i, { rank: 12, labelKey: "recommendedUtility" }],
  [/\bprotection\s+scroll\b/i, { rank: 20, labelKey: "recommendedProgression" }],
  [/\brelease\s+scroll\b/i, { rank: 21, labelKey: "recommendedProgression" }],
  [/\bamulet\b/i, { rank: 24, labelKey: "recommendedProgression" }],
  [/\bblessing\b/i, { rank: 29, labelKey: "recommendedProgression" }],
  [/\bfxp\s+booster\b/i, { rank: 32, labelKey: "recommendedProgression" }],
  [/\bpet\b|\bpartner\b/i, { rank: 40, labelKey: "recommendedPetHelp" }],
];

const highConversionVnumRanks = new Map<number, number>([
  [30091, 0],
  [30092, 1],
  [9283, 5],
  [31114, 6],
  [31115, 7],
  [31116, 8],
  [31117, 9],
  [31110, 10],
  [31111, 11],
  [31112, 12],
  [31113, 13],
  [1218, 20],
  [1219, 21],
  [1363, 22],
  [1364, 23],
  [30089, 30],
  [30087, 31],
  [30088, 32],
  [1286, 30],
  [1285, 31],
]);

const highConversionNameRanks: Array<[RegExp, number]> = [
  [/\bpremium\b.*\bbattle\s*pass\b/i, 0],
  [/\bbattle\s*pass\b/i, 1],
  [/\bprotection\s+scroll\b/i, 10],
  [/\brelease\s+scroll\b/i, 11],
  [/\bscroll\b/i, 19],
  [/\bauto[-\s]?loot\b/i, 20],
  [/\bticket\b/i, 24],
  [/\bblessing\b/i, 30],
];

const petsPartnersCategoryRanks = new Map<number, number>([
  [4800, 0],
]);

function getHighConversionRank(item: ShopDisplayItem): number {
  const vnumRank = highConversionVnumRanks.get(item.vnum);
  if (vnumRank !== undefined) return vnumRank;

  const nameRank = highConversionNameRanks.find(([pattern]) => pattern.test(item.name));
  return nameRank?.[1] ?? Number.MAX_SAFE_INTEGER;
}

function getShopRecommendation(item: ShopDisplayItem): ShopRecommendation | null {
  const vnumRecommendation = recommendedVnumRanks.get(item.vnum);
  if (vnumRecommendation) return vnumRecommendation;

  const nameRecommendation = recommendedNameRanks.find(([pattern]) => pattern.test(item.name));
  return nameRecommendation?.[1] ?? null;
}

function getPetsPartnersCategoryRank(item: ShopDisplayItem): number {
  return petsPartnersCategoryRanks.get(item.vnum) ?? Number.MAX_SAFE_INTEGER;
}

export function formatShopItemName(name: string, quantity: number): string {
  const normalizedQuantity = Number.isFinite(quantity) ? Math.trunc(quantity) : 1;
  return normalizedQuantity > 1 ? `${name} (x${normalizedQuantity})` : name;
}

export function getShopItemDescriptionLines(
  description: string | null,
  options: ShopDescriptionLineOptions = {},
): string[] {
  const hiddenLineSet = new Set(
    (options.hiddenLines ?? []).map((line) => line.trim().toLowerCase()),
  );
  const lines = (description || "")
    .replace(/\[n\]/gi, "\n")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line && !hiddenLineSet.has(line.toLowerCase()));

  if (options.preserveMetadataSections) {
    return lines.map((line) => {
      const match = metadataSectionPattern.exec(line);
      return match ? `${match[1]}:` : line;
    });
  }

  const metadataStartIndex = lines.findIndex((line) =>
    metadataSectionPattern.test(line),
  );

  return metadataStartIndex === -1 ? lines : lines.slice(0, metadataStartIndex);
}

export function getShopItemRecommendationLabelKey(
  item: ShopDisplayItem,
): ShopRecommendationLabelKey | null {
  return getShopRecommendation(item)?.labelKey ?? null;
}

export function sortRecommendedShopItems<T extends ShopDisplayItem>(items: T[]): T[] {
  return [...items]
    .filter((item) => getShopRecommendation(item) !== null)
    .sort((left, right) => {
      const leftRecommendation = getShopRecommendation(left);
      const rightRecommendation = getShopRecommendation(right);

      if (leftRecommendation && rightRecommendation) {
        if (leftRecommendation.rank !== rightRecommendation.rank) {
          return leftRecommendation.rank - rightRecommendation.rank;
        }
      }

      if (left.isFeatured !== right.isFeatured) return left.isFeatured ? -1 : 1;
      if (left.sortOrder !== right.sortOrder) return left.sortOrder - right.sortOrder;
      return left.id - right.id;
    });
}

export function sortShopItemsForDefaultPage<T extends ShopDisplayItem>(items: T[]): T[] {
  return [...items].sort((left, right) => {
    const leftRank = getHighConversionRank(left);
    const rightRank = getHighConversionRank(right);

    if (leftRank !== rightRank) return leftRank - rightRank;
    if (left.isFeatured !== right.isFeatured) return left.isFeatured ? -1 : 1;
    if (left.sortOrder !== right.sortOrder) return left.sortOrder - right.sortOrder;
    return left.id - right.id;
  });
}

export function sortPetsPartnersShopItems<T extends ShopDisplayItem>(items: T[]): T[] {
  return [...items].sort((left, right) => {
    const leftRank = getPetsPartnersCategoryRank(left);
    const rightRank = getPetsPartnersCategoryRank(right);

    if (leftRank !== rightRank) return leftRank - rightRank;
    if (left.sortOrder !== right.sortOrder) return left.sortOrder - right.sortOrder;
    return left.id - right.id;
  });
}

export function paginateShopItems<T>(items: T[], page: number, perPage: number): T[] {
  const safePerPage = Math.max(1, Math.trunc(perPage));
  const safePage = Math.max(1, Math.trunc(page));
  const start = (safePage - 1) * safePerPage;

  return items.slice(start, start + safePerPage);
}

export function getShopItemTotalPages(totalItems: number, perPage: number): number {
  return Math.max(1, Math.ceil(totalItems / Math.max(1, perPage)));
}
