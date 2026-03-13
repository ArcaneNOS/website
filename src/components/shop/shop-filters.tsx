"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

const SORT_OPTIONS: Record<string, string> = {
  best: "bestMatch",
  price_asc: "priceLowHigh",
  price_desc: "priceHighLow",
};

interface ShopFiltersProps {
  sortBy: string;
  onSortChange: (value: string) => void;
  t: (key: string) => string;
}

export function ShopFilters({
  sortBy,
  onSortChange,
  t,
}: ShopFiltersProps) {
  return (
    <div className="flex items-center gap-3">
      <Select value={sortBy} onValueChange={(v) => { if (v) onSortChange(v); }}>
        <SelectTrigger className="w-[200px] lg:w-[242px] h-[40px] bg-[#0e1838] text-white border-[#1a2d5a] rounded-[8px] text-[13px]">
          <span className="flex flex-1 text-left truncate">
            {t(SORT_OPTIONS[sortBy] || "sortBy")}
          </span>
        </SelectTrigger>
        <SelectContent className="bg-[#0e1838] border-[#1a2d5a] text-white">
          <SelectItem value="best">{t("bestMatch")}</SelectItem>
          <SelectItem value="price_asc">{t("priceLowHigh")}</SelectItem>
          <SelectItem value="price_desc">{t("priceHighLow")}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
