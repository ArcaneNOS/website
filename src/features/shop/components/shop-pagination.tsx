"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ELLIPSIS = "ellipsis";

interface ShopPaginationProps {
  page: number;
  totalPages: number;
  itemRangeLabel?: string;
  statusLabel?: string;
  firstLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  lastLabel?: string;
  onPageChange: (page: number) => void;
}

type PaginationItem = number | typeof ELLIPSIS;

export function getShopPaginationItems(page: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const selectedPages = new Set<number>([1, totalPages]);

  if (page <= 4) {
    for (let p = 2; p <= 5; p++) selectedPages.add(p);
  } else if (page >= totalPages - 3) {
    for (let p = totalPages - 4; p < totalPages; p++) selectedPages.add(p);
  } else {
    for (let p = page - 1; p <= page + 1; p++) selectedPages.add(p);
  }

  const sortedPages = [...selectedPages].sort((left, right) => left - right);
  const items: PaginationItem[] = [];

  sortedPages.forEach((p, index) => {
    const previous = sortedPages[index - 1];
    if (previous !== undefined && p - previous > 1) {
      items.push(ELLIPSIS);
    }

    items.push(p);
  });

  return items;
}

function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(page, 1), totalPages);
}

export function ShopPagination({
  page,
  totalPages,
  itemRangeLabel,
  statusLabel,
  firstLabel = "First page",
  previousLabel = "Previous page",
  nextLabel = "Next page",
  lastLabel = "Last page",
  onPageChange,
}: ShopPaginationProps) {
  if (totalPages <= 1) return null;

  const currentPage = clampPage(page, totalPages);
  const pages = getShopPaginationItems(currentPage, totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <div className="mt-8 flex w-full max-w-full flex-col items-center justify-between gap-4 rounded-[10px] border border-[#b5c1d4]/70 bg-[#d8dfeb]/72 px-4 py-3 shadow-[0_10px_24px_rgba(0,16,48,0.10)] lg:flex-row xl:w-[1509px]">
      <div className="flex flex-col items-center gap-1 text-center lg:items-start lg:text-left">
        {itemRangeLabel && (
          <p className="text-[13px] font-bold text-[#06142e]">{itemRangeLabel}</p>
        )}
        {statusLabel && (
          <p className="text-[12px] font-semibold text-[#2e3a6b]">{statusLabel}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          aria-label={firstLabel}
          onClick={() => onPageChange(1)}
          disabled={isFirstPage}
          className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[6px] bg-[#0e1838] text-white transition-colors hover:bg-[#1a2d5a] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={previousLabel}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isFirstPage}
          className="flex h-[34px] min-w-[34px] cursor-pointer items-center justify-center gap-1 rounded-[6px] bg-[#0e1838] px-2 text-[12px] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#1a2d5a] disabled:cursor-not-allowed disabled:opacity-30 sm:px-3"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{previousLabel}</span>
        </button>

        {pages.map((p, index) =>
          p === ELLIPSIS ? (
            <span
              key={`${p}-${index}`}
              className="flex h-[34px] w-[28px] items-center justify-center text-[13px] font-bold text-[#2e3a6b]"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === currentPage ? "page" : undefined}
              className={cn(
                "h-[34px] min-w-[34px] cursor-pointer rounded-[6px] px-2 text-[13px] font-bold transition-colors",
                p === currentPage
                  ? "bg-[#5c94db] text-white shadow-[0_4px_10px_rgba(47,123,213,0.35)]"
                  : "bg-[#0e1838] text-[#d7e7ff] hover:bg-[#1a2d5a]",
              )}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label={nextLabel}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isLastPage}
          className="flex h-[34px] min-w-[34px] cursor-pointer items-center justify-center gap-1 rounded-[6px] bg-[#0e1838] px-2 text-[12px] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#1a2d5a] disabled:cursor-not-allowed disabled:opacity-30 sm:px-3"
        >
          <span className="hidden sm:inline">{nextLabel}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={lastLabel}
          onClick={() => onPageChange(totalPages)}
          disabled={isLastPage}
          className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[6px] bg-[#0e1838] text-white transition-colors hover:bg-[#1a2d5a] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronsRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
