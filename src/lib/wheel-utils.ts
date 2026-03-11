import type { WheelPrize, WonPrize } from "@/types/api";

export function getPrizeName(prize: WheelPrize | WonPrize): string {
  if ("name" in prize && prize.name) return prize.name;
  switch (prize.prizeType) {
    case "Coins": return `${prize.amount} Coins`;
    case "Gold": return `${prize.amount >= 1000 ? `${prize.amount / 1000}K` : prize.amount} Gold`;
    case "Item": return `Item #${prize.itemVNum}`;
    case "Jackpot": return "Jackpot";
  }
}
