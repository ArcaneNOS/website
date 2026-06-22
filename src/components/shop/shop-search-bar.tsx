"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShopSearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  clearLabel?: string;
  className?: string;
  inputClassName?: string;
}

export function ShopSearchBar({
  value,
  onChange,
  placeholder = "Search items...",
  clearLabel = "Clear search",
  className,
  inputClassName,
}: ShopSearchBarProps) {
  return (
    <div className={cn("relative", className)}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-[42px] w-full rounded-[8px] bg-[#cad3e1] py-0 pl-9 pr-12 text-[14px] font-semibold text-[#06142e] outline-none placeholder:text-[#2e3a6b] lg:text-[16px]",
          inputClassName,
        )}
      />
      {value.length > 0 && (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#2e3a6b] transition-colors hover:bg-[#b9c4d4] hover:text-[#06142e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5c94db]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
