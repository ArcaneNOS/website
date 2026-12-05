"use client";

import type { CoinPackage } from "@/features/billing/types";
import { CoinPackageCard } from "@/features/billing/components/coin-package-card";
import { isPopularPackage } from "../packages";

interface PackageGridProps {
  packages: CoinPackage[];
  quantities: Record<number, number>;
  onSelect: (id: number) => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
}

function getBadge(pkg: CoinPackage, index: number, total: number): "popular" | "bestPrice" | null {
  if (total <= 1) return null;
  if (isPopularPackage(pkg)) return "popular";
  if (index === (total >= 8 ? 7 : total - 1)) return "bestPrice";
  return null;
}

function getArtworkIndex(pkg: CoinPackage, fallbackIndex: number): number {
  const packageTier = pkg.baseCoins ?? pkg.coins;

  switch (packageTier) {
    case 500:
    case 2750:
      return 3;
    case 1000:
    case 5750:
      return 4;
    case 2000:
    case 12000:
      return 2;
    default:
      return fallbackIndex;
  }
}

export function PackageGrid({
  packages,
  quantities,
  onSelect,
  onIncrement,
  onDecrement,
}: PackageGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(248px,248px))] justify-center gap-[22px]">
      {packages.map((pkg, index) => {
        const quantity = quantities[pkg.id] ?? 0;

        return (
          <CoinPackageCard
            key={pkg.id}
            pkg={pkg}
            selected={quantity > 0}
            quantity={quantity}
            onSelect={onSelect}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            badge={getBadge(pkg, index, packages.length)}
            artworkIndex={getArtworkIndex(pkg, index)}
          />
        );
      })}
    </div>
  );
}
