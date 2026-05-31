"use client";

import { cn } from "@/lib/utils";

interface ShopSearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

export function ShopSearchBar({
  value,
  onChange,
  placeholder = "Search items...",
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
          "h-[42px] w-full rounded-[8px] bg-[#cad3e1] px-9 text-[14px] font-semibold text-[#06142e] outline-none placeholder:text-[#2e3a6b] lg:text-[16px]",
          inputClassName,
        )}
      />
    </div>
  );
}
