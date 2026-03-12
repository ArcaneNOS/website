"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { imgIconCoins } from "@/lib/assets";
import { CheckmarkIcon } from "@/components/ui/checkmark-icon";
import type { CoinPackage } from "@/types/api";

interface CoinPackageCardProps {
  pkg: CoinPackage;
  selected: boolean;
  onSelect: (id: number) => void;
  badge?: "popular" | "bestPrice" | null;
}

const badgeStyles = {
  popular: "bg-[#4ade80] text-[#0a1a2a]",
  bestPrice: "bg-[#f43f5e] text-white",
};

export function CoinPackageCard({ pkg, selected, onSelect, badge }: CoinPackageCardProps) {
  const t = useTranslations("buyCoins");
  const price = (pkg.priceCents / 100).toFixed(2);
  // Base rate: 1 coin = 1 cent. Bonus = coins beyond what priceCents would give at base rate.
  const baseCoins = pkg.priceCents;
  const bonus = pkg.coins - baseCoins;
  const bonusPercent = bonus > 0 ? Math.round((bonus / baseCoins) * 100) : 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(pkg.id)}
      className={cn(
        "relative flex flex-col items-center rounded-[12px] border-2 p-4 pt-6 pb-5 transition-all cursor-pointer",
        "bg-gradient-to-b from-[#0d2147] to-[#091633]",
        selected
          ? "border-[rgba(107,188,243,0.9)] shadow-[0_0_20px_rgba(107,188,243,0.3)]"
          : "border-[rgba(107,188,243,0.3)] hover:border-[rgba(107,188,243,0.5)]",
      )}
    >
      {/* Badge */}
      {badge && (
        <div className={cn(
          "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase whitespace-nowrap z-10",
          badgeStyles[badge],
        )}>
          {t(badge)}
        </div>
      )}

      {/* Selection checkmark */}
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#6bbcf3] flex items-center justify-center">
          <CheckmarkIcon />
        </div>
      )}

      {/* Coin icon */}
      <div className="w-16 h-16 mb-3 flex items-center justify-center">
        <Image src={imgIconCoins} alt="" width={48} height={48} unoptimized />
      </div>

      {/* Coin amount */}
      <span className="text-white font-bold text-[18px] leading-tight">
        {t("coins", { amount: pkg.coins.toLocaleString() })}
      </span>

      {/* Bonus info */}
      {bonus > 0 && (
        <span className="text-[#fecc08] text-[12px] font-semibold mt-1">
          {t("bonus", { bonus: bonus.toLocaleString(), percent: bonusPercent })}
        </span>
      )}

      {/* Separator */}
      <div className="w-full h-px bg-[rgba(107,188,243,0.2)] my-3" />

      {/* Price */}
      <span className="text-[#9cc7ff] font-bold text-[16px]">
        ${price}
      </span>
    </button>
  );
}
