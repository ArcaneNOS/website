import type { WheelPrize, WheelPrizeType, WonPrize } from "@/types/api";

const PRIZE_TYPE_MAP: Record<number, WheelPrizeType> = {
  0: "Coins",
  1: "Gold",
  2: "Item",
  3: "Jackpot",
};

/** Convert numeric prizeType from backend enum to string */
export function mapPrizeType(value: number | string): WheelPrizeType {
  if (typeof value === "string") return value as WheelPrizeType;
  return PRIZE_TYPE_MAP[value] ?? "Coins";
}

/** Normalize a single prize from backend (numeric enum → string type) */
export function normalizePrize<T extends { prizeType: number | string }>(prize: T): T {
  const mapped = mapPrizeType(prize.prizeType);
  if (mapped === prize.prizeType) return prize;
  return { ...prize, prizeType: mapped };
}

/** Normalize prizes from backend (numeric enums → string types) */
export function normalizePrizes<T extends { prizeType: number | string }>(prizes: T[]): T[] {
  return prizes.map(normalizePrize);
}

export function normalizeWheelSlices<T extends { prize: { prizeType: number | string } }>(slices: T[]): T[] {
  return slices.map((slice) => ({
    ...slice,
    prize: normalizePrize(slice.prize),
  }));
}

export function getPrizeIcon(prize?: WheelPrize | WonPrize | null): string | null {
  const icon = prize?.icon?.trim();
  return icon ? icon : null;
}

export function getPrizeName(prize: WheelPrize | WonPrize): string {
  if ("name" in prize && prize.name) return prize.name;
  switch (prize.prizeType) {
    case "Coins": return `${prize.amount} Coins`;
    case "Gold": return `${prize.amount >= 1000 ? `${prize.amount / 1000}K` : prize.amount} Gold`;
    case "Item": return `Item #${prize.itemVNum}`;
    case "Jackpot": return "Jackpot";
  }
}
