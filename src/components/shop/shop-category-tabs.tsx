"use client";

import { cn } from "@/lib/utils";
import type { ShopCategory } from "@/types/api";

interface ShopCategoryTabsProps {
  categories: ShopCategory[];
  activeSlug: string | null;
  onSelect: (slug: string | null) => void;
}

export function ShopCategoryTabs({
  categories,
  activeSlug,
  onSelect,
}: ShopCategoryTabsProps) {
  return (
    <div className="flex items-center gap-8 lg:gap-[60px] overflow-x-auto pb-3 border-b border-[rgba(156,199,255,0.2)]">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer",
          activeSlug === null
            ? "text-[#06142e]"
            : "text-[#2e3a6b] hover:text-[#06142e]",
        )}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.slug)}
          className={cn(
            "text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer",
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
