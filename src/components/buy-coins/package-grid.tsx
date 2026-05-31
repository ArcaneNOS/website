"use client";

import type { CoinPackage } from "@/types/api";
import { CoinPackageCard } from "@/components/buy-coins/coin-package-card";

interface PackageGridProps {
  packages: CoinPackage[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

function getBadge(pkg: CoinPackage, index: number, total: number): "popular" | "bestPrice" | null {
  if (total <= 1) return null;
  if (pkg.priceCents === 2500) return "popular";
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

export function PackageGrid({ packages, selectedId, onSelect }: PackageGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(248px,248px))] justify-center gap-[22px]">
      {packages.map((pkg, index) => (
        <CoinPackageCard
          key={pkg.id}
          pkg={pkg}
          selected={selectedId === pkg.id}
          onSelect={onSelect}
          badge={getBadge(pkg, index, packages.length)}
          artworkIndex={getArtworkIndex(pkg, index)}
        />
      ))}
    </div>
  );
}
