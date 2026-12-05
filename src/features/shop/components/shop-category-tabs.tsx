"use client";

import { cn } from "@/lib/utils";
import type { ShopCategory } from "@/features/shop/types";

interface ShopCategoryTabsProps {
  categories: ShopCategory[];
  activeSlug: string | null;
  recommendedSlug?: string;
  recommendedLabel?: string;
  allLabel?: string;
  onSelect: (slug: string | null) => void;
}

export function ShopCategoryTabs({
  categories,
  activeSlug,
  recommendedSlug,
  recommendedLabel = "Recommended",
  allLabel = "All",
  onSelect,
}: ShopCategoryTabsProps) {
  return (
    <div className="flex items-center gap-8 overflow-x-auto border-b border-[rgba(46,58,107,0.14)] pb-[19px] lg:gap-[60px]">
      {recommendedSlug && (
        <button
          onClick={() => onSelect(recommendedSlug)}
          className={cn(
            "cursor-pointer whitespace-nowrap text-[15px] font-semibold transition-colors lg:text-[16px]",
            activeSlug === recommendedSlug
              ? "text-[#06142e]"
              : "text-[#2e3a6b] hover:text-[#06142e]",
          )}
        >
          {recommendedLabel}
        </button>
      )}
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "cursor-pointer whitespace-nowrap text-[15px] font-semibold transition-colors lg:text-[16px]",
          activeSlug === null
            ? "text-[#06142e]"
            : "text-[#2e3a6b] hover:text-[#06142e]",
        )}
      >
        {allLabel}
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.slug)}
          className={cn(
            "cursor-pointer whitespace-nowrap text-[15px] font-semibold transition-colors lg:text-[16px]",
            activeSlug === cat.slug
              ? "text-[#06142e]"
              : "text-[#2e3a6b] hover:text-[#06142e]",
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
