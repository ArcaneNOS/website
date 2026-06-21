export const DEFAULT_SHOP_CATALOG_LIMIT = 100;

type ShopDisplayItem = {
  id: number;
  vnum: number;
  name: string;
  quantity: number;
  sortOrder: number;
  isFeatured: boolean;
};

const highConversionVnumRanks = new Map<number, number>([
  [9283, 0],
  [1218, 10],
  [1219, 11],
  [1363, 12],
  [1364, 13],
  [30089, 20],
  [30087, 21],
  [30088, 22],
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

function getHighConversionRank(item: ShopDisplayItem): number {
  const vnumRank = highConversionVnumRanks.get(item.vnum);
  if (vnumRank !== undefined) return vnumRank;

  const nameRank = highConversionNameRanks.find(([pattern]) => pattern.test(item.name));
  return nameRank?.[1] ?? Number.MAX_SAFE_INTEGER;
}

export function formatShopItemName(name: string, quantity: number): string {
  const normalizedQuantity = Number.isFinite(quantity) ? Math.trunc(quantity) : 1;
  return normalizedQuantity > 1 ? `${name} (x${normalizedQuantity})` : name;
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

export function paginateShopItems<T>(items: T[], page: number, perPage: number): T[] {
  const safePerPage = Math.max(1, Math.trunc(perPage));
  const safePage = Math.max(1, Math.trunc(page));
  const start = (safePage - 1) * safePerPage;

  return items.slice(start, start + safePerPage);
}

export function getShopItemTotalPages(totalItems: number, perPage: number): number {
  return Math.max(1, Math.ceil(totalItems / Math.max(1, perPage)));
}
