"use client";

import { cn } from "@/lib/utils";

interface ShopPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function ShopPagination({
  page,
  totalPages,
  onPageChange,
}: ShopPaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-1.5 rounded-[6px] text-[13px] font-semibold text-white bg-[#0e1838] hover:bg-[#1a2d5a] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        ←
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={cn(
            "w-[32px] h-[32px] rounded-[6px] text-[13px] font-semibold transition-colors cursor-pointer",
            p === page
              ? "bg-[#5c94db] text-white"
              : "bg-[#0e1838] text-[#a4b4cb] hover:bg-[#1a2d5a]",
          )}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="px-3 py-1.5 rounded-[6px] text-[13px] font-semibold text-white bg-[#0e1838] hover:bg-[#1a2d5a] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        →
      </button>
    </div>
  );
}
