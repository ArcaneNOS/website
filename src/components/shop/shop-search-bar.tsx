"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShopSearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}

export function ShopSearchBar({
  value,
  onChange,
  placeholder = "Search items...",
  className,
}: ShopSearchBarProps) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2e3a6b]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-[40px] bg-[#cad3e1] rounded-[8px] pl-10 pr-4 text-[14px] text-[#06142e] placeholder:text-[#6b7a99] outline-none"
      />
    </div>
  );
}
