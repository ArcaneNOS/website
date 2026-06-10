"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { imgButton, imgShopCardBg, imgShopCoinSm } from "@/lib/assets";

const coinAmountFormatter = new Intl.NumberFormat("fr-FR");

interface ShopCartDockProps {
  count: number;
  total: number;
  onOpen: () => void;
  t: (key: string, values?: Record<string, string | number>) => string;
}

/**
 * Persistent cart summary shown as soon as the cart has items: a full-width
 * bottom bar on mobile, a floating card at the bottom-right on desktop. The
 * whole dock is a single tap target that opens the cart dialog.
 */
export function ShopCartDock({ count, total, onOpen, t }: ShopCartDockProps) {
  if (count === 0) return null;

  return (
    <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 animate-in fade-in slide-in-from-bottom-4 duration-300 lg:inset-x-auto lg:bottom-6 lg:right-6">
      <button
        type="button"
        onClick={onOpen}
        aria-label={t("cartButtonLabel", { count })}
        className="group flex w-full cursor-pointer items-center gap-3 rounded-[8px] border border-[rgba(107,188,243,0.78)] px-4 py-3 text-left shadow-[inset_0_0_0_3px_rgba(3,16,49,0.82),inset_0_0_0_4px_rgba(107,188,243,0.72),0_14px_36px_rgba(0,8,24,0.6)] transition-[transform,border-color,box-shadow] duration-200 hover:border-[rgba(107,188,243,1)] hover:shadow-[inset_0_0_0_3px_rgba(3,16,49,0.82),inset_0_0_0_4px_rgba(107,188,243,0.95),0_14px_36px_rgba(0,8,24,0.65)] sm:gap-4 sm:px-5 lg:w-auto lg:py-[14px] lg:hover:-translate-y-0.5"
        style={{
          backgroundImage: `url(${imgShopCardBg})`,
          backgroundSize: "100% 100%",
        }}
      >
        <ShoppingCart
          className="h-[22px] w-[22px] shrink-0 text-[#9cc7ff]"
          aria-hidden="true"
        />

        {/* Summary: stacked on mobile, single line on desktop */}
        <span className="flex min-w-0 flex-1 flex-col gap-[3px] lg:flex-initial lg:flex-row lg:items-center lg:gap-3">
          <span key={count} className="animate-in fade-in truncate text-[13px] font-semibold text-white duration-300 sm:text-[14px]">
            {t("cartDockItems", { count })}
          </span>
          <span className="hidden h-[20px] w-px bg-[rgba(107,188,243,0.35)] lg:block" aria-hidden="true" />
          <span className="flex items-center gap-[6px] whitespace-nowrap">
            <Image
              src={imgShopCoinSm}
              alt=""
              width={14}
              height={14}
              unoptimized
              className="h-[14px] w-[14px]"
            />
            <span key={total} className="animate-in fade-in text-[15px] font-semibold leading-none text-[#9cc7ff] duration-300 sm:text-[16px]">
              {coinAmountFormatter.format(total)}
            </span>
          </span>
        </span>

        {/* CTA — same visual as ArcaneButton (imgButton background) */}
        <span className="relative inline-flex h-[38px] w-[150px] shrink-0 items-center justify-center overflow-hidden whitespace-nowrap text-[13px] font-bold text-white lg:h-[40px] lg:w-[170px] lg:text-[14px]">
          <Image
            src={imgButton}
            alt=""
            fill
            unoptimized
            className="pointer-events-none object-cover transition-[filter,transform] duration-200 ease-out group-hover:scale-[1.01] group-hover:brightness-110 group-hover:saturate-[1.12]"
          />
          <span className="relative z-10" style={{ textShadow: "0px 4px 4px rgba(50,58,169,0.7)" }}>
            {t("cartDockView")}
          </span>
        </span>
      </button>
    </div>
  );
}
