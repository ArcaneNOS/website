"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import {
  imgBuyCoinsCardBg,
  imgBuyCoinsCardPanelBg,
  imgBuyCoinsCardSep,
  imgBuyCoinsCoinIcon,
  imgBuyCoinsPackageArt,
} from "@/lib/assets";
import type { CoinPackage } from "@/types/api";

interface CoinPackageCardProps {
  pkg: CoinPackage;
  selected: boolean;
  onSelect: (id: number) => void;
  quantity?: number;
  onIncrement?: (id: number) => void;
  onDecrement?: (id: number) => void;
  badge?: "popular" | "bestPrice" | null;
  artworkIndex?: number;
}

const badgeStyles = {
  popular: "bg-[#6bbcf3] text-white",
  bestPrice: "bg-[#ff315f] text-white",
};

const artworkLayout = [
  { width: 84, height: 65, top: 90 },
  { width: 148, height: 114, top: 45 },
  { width: 143, height: 128, top: 31 },
  { width: 152, height: 119, top: 38 },
  { width: 164, height: 133, top: 27 },
  { width: 164, height: 120, top: 39 },
  { width: 152, height: 123, top: 30 },
  { width: 164, height: 120, top: 39 },
  { width: 152, height: 123, top: 30 },
  { width: 143, height: 128, top: 31 },
] as const;

function CoinArtwork({ variant }: { variant: number }) {
  const index = variant % imgBuyCoinsPackageArt.length;
  const layout = artworkLayout[index];

  return (
    <Image
      src={imgBuyCoinsPackageArt[index]}
      alt=""
      width={layout.width}
      height={layout.height}
      unoptimized
      className="absolute left-1/2 z-10 max-w-none -translate-x-1/2"
      style={{
        top: layout.top,
        width: layout.width,
        height: layout.height,
      }}
    />
  );
}

function SelectionMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute right-[10px] top-[9px] z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-colors",
        selected
          ? "border-[#6bbcf3] bg-[#6bbcf3]"
          : "border-[rgba(156,199,255,0.5)] bg-transparent",
      )}
    >
      <svg
        width="11"
        height="9"
        viewBox="0 0 11 9"
        fill="none"
        className={cn(
          "transition-colors",
          selected ? "text-[#06142e]" : "text-[rgba(156,199,255,0.38)]",
        )}
      >
        <path
          d="M1.25 4.5L4.25 7.25L9.75 1.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.35"
        />
      </svg>
    </span>
  );
}

function formatEuroPrice(priceCents: number) {
  const euros = priceCents / 100;
  return Number.isInteger(euros) ? `${euros}€` : `${euros.toFixed(2)}€`;
}

export function CoinPackageCard({
  pkg,
  selected,
  onSelect,
  quantity = 0,
  onIncrement,
  onDecrement,
  badge,
  artworkIndex = 0,
}: CoinPackageCardProps) {
  const t = useTranslations("buyCoins");
  const baseCoins = pkg.baseCoins ?? pkg.priceCents;
  const bonus = pkg.bonusCoins ?? Math.max(0, pkg.coins - baseCoins);
  const bonusPercent = bonus > 0 ? Math.round((bonus / baseCoins) * 100) : 0;
  const amount = baseCoins.toLocaleString();
  const baseAmount = baseCoins.toLocaleString();
  const priceLabel = formatEuroPrice(pkg.priceCents);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(pkg.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(pkg.id);
        }
      }}
      className={cn(
        "group relative h-[323px] w-[248px] shrink-0 cursor-pointer overflow-hidden p-[5px] text-left outline-none transition-[filter,opacity,transform] focus-visible:drop-shadow-[0_0_14px_rgba(107,188,243,0.36)]",
        selected
          ? "brightness-110 drop-shadow-[0_0_14px_rgba(107,188,243,0.28)]"
          : "hover:brightness-110",
      )}
    >
      <Image
        src={imgBuyCoinsCardBg}
        alt=""
        fill
        sizes="248px"
        unoptimized
        className="pointer-events-none object-fill"
      />

      <div className="relative h-[159px] w-[238px] overflow-hidden rounded-t-[16px] border-[0.5px] border-[rgba(107,188,243,0.7)]">
        <Image
          src={imgBuyCoinsCardPanelBg}
          alt=""
          fill
          sizes="238px"
          unoptimized
          className="pointer-events-none object-fill"
        />

        {badge === "popular" && (
          <div
            className={cn(
              "absolute z-20 rounded-[7px] px-[13px] py-[3px] text-[10px] font-bold leading-none shadow-[0_5px_10px_rgba(0,0,0,0.25)]",
              "left-[13px] top-[10px]",
              badgeStyles[badge],
            )}
          >
            {t(badge)}
          </div>
        )}

        <SelectionMark selected={selected} />

        <CoinArtwork variant={artworkIndex} />
      </div>

      <div className="relative h-[154px] w-[238px] overflow-hidden rounded-b-[16px] border-[0.5px] border-t-0 border-[rgba(107,188,243,0.7)]">
        {badge === "bestPrice" && (
          <div
            className={cn(
              "absolute bottom-[10px] right-[10px] z-20 rounded-[7px] px-[11px] py-[3px] text-[10px] font-bold leading-none shadow-[0_5px_10px_rgba(0,0,0,0.25)]",
              selected && "bottom-[52px]",
              badgeStyles[badge],
            )}
          >
            {t(badge)}
          </div>
        )}

        <div className="absolute left-[18px] top-[17px] flex flex-col items-start">
          <div className="flex items-center gap-[8px]">
            <Image
              src={imgBuyCoinsCoinIcon}
              alt=""
              width={24}
              height={24}
              unoptimized
              className="h-[24px] w-[24px]"
            />
            <span className="max-w-[180px] truncate text-[24px] font-semibold leading-[33px] text-white">
              {t("coins", { amount })}
            </span>
          </div>

          <span className="mt-[2px] min-h-[17px] max-w-[200px] truncate text-[12px] font-semibold leading-[17px] text-[#a4b4cb]">
            {bonus > 0
              ? `${baseAmount} ${t("bonus", {
                  bonus: bonus.toLocaleString(),
                  percent: bonusPercent,
                })}`
              : ""}
          </span>

          <Image
            src={imgBuyCoinsCardSep}
            alt=""
            width={90}
            height={11}
            unoptimized
            className="mt-[10px] h-[11px] w-[90px]"
          />

          <div className="mt-[14px] flex items-center gap-[8px] py-[4px]">
            <Image
              src={imgBuyCoinsCoinIcon}
              alt=""
              width={16}
              height={16}
              unoptimized
              className="h-[16px] w-[16px]"
            />
            <span className="text-[16px] font-semibold leading-[22px] text-[#9cc7ff]">
              {priceLabel}
            </span>
          </div>
        </div>

        {selected && (
          <div
            className="absolute bottom-[15px] right-[12px] z-30 flex h-[30px] items-center rounded-full border border-[#6bbcf3] bg-[#06183a]/90 text-white shadow-[0_8px_16px_rgba(0,0,0,0.25)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label={t("decreaseQuantity")}
              onClick={() => onDecrement?.(pkg.id)}
              className="flex h-[28px] w-[30px] items-center justify-center rounded-l-full text-[18px] font-bold leading-none text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
            >
              -
            </button>
            <span className="min-w-[34px] text-center text-[13px] font-bold leading-none text-white">
              x{quantity}
            </span>
            <button
              type="button"
              aria-label={t("increaseQuantity")}
              onClick={() => onIncrement?.(pkg.id)}
              className="flex h-[28px] w-[30px] items-center justify-center rounded-r-full text-[18px] font-bold leading-none text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
