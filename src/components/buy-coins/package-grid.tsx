"use client";

import type { CoinPackage } from "@/types/api";
import { CoinPackageCard } from "@/components/buy-coins/coin-package-card";

interface PackageGridProps {
  packages: CoinPackage[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  columns?: 4 | 5;
}

function getBadge(index: number, total: number): "popular" | "bestPrice" | null {
  if (total <= 2) return null;
  const mid = Math.floor(total / 2);
  if (index === mid) return "popular";
  if (index === total - 1) return "bestPrice";
  return null;
}

export function PackageGrid({ packages, selectedId, onSelect, columns = 5 }: PackageGridProps) {
  const gridCols = columns === 4
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5";

  return (
    <div className={`grid ${gridCols} gap-4`}>
      {packages.map((pkg, index) => (
        <CoinPackageCard
          key={pkg.id}
          pkg={pkg}
          selected={selectedId === pkg.id}
          onSelect={onSelect}
          badge={getBadge(index, packages.length)}
        />
      ))}
    </div>
  );
}
