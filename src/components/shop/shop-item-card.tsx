"use client";

import Image from "next/image";
import {
  imgShopCardBg,
  imgShopCardSep,
  imgShopCoinSm,
} from "@/lib/assets";
import { getDiscountedPrice } from "@/components/shop/shop-item-grid";

interface ShopItemCardProps {
  name: string;
  iconUrl: string;
  price: number;
  discountPercent: number | null;
  onClick: () => void;
}

export function ShopItemCard({
  name,
  iconUrl,
  price,
  discountPercent,
  onClick,
}: ShopItemCardProps) {
  const hasDiscount = discountPercent && discountPercent > 0;
  const discountedPrice = getDiscountedPrice(price, discountPercent);

  return (
    <button
      onClick={onClick}
      className="group relative flex h-[219px] w-full max-w-[261px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[8px] border border-[rgba(107,188,243,0.78)] px-6 py-[17px] text-left shadow-[inset_0_0_0_3px_rgba(3,16,49,0.82),inset_0_0_0_4px_rgba(107,188,243,0.72)] transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-[rgba(107,188,243,1)] hover:shadow-[inset_0_0_0_3px_rgba(3,16,49,0.82),inset_0_0_0_4px_rgba(107,188,243,0.95)]"
      style={{
        backgroundImage: `url(${imgShopCardBg})`,
        backgroundSize: "100% 100%",
      }}
    >
      <div className="relative mb-3 flex h-[52px] w-[58px] items-center justify-center">
        <Image
          src={iconUrl}
          alt={name}
          width={58}
          height={58}
          unoptimized
          className="max-h-[52px] w-auto object-contain"
        />
      </div>

      <h3 className="relative mb-4 line-clamp-2 w-full text-center text-[20px] font-semibold leading-tight text-white lg:text-[24px]">
        {name}
      </h3>

      <Image
        src={imgShopCardSep}
        alt=""
        width={90}
        height={11}
        unoptimized
        className="relative mb-[10px] h-[11px] w-[90px]"
      />

      <div className="relative flex items-center justify-center gap-2">
        {hasDiscount && (
          <span className="text-[12px] text-[#6b7a99] line-through">
            {price}
          </span>
        )}
        <Image src={imgShopCoinSm} alt="" width={14} height={14} unoptimized />
        <span className="text-[16px] font-semibold text-[#9cc7ff]">
          {discountedPrice}
        </span>
      </div>
    </button>
  );
}
