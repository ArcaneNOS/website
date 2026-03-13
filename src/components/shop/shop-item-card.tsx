"use client";

import Image from "next/image";
import { imgIconCoins } from "@/lib/assets";
import { getDiscountedPrice } from "@/components/shop/shop-item-grid";

interface ShopItemCardProps {
  name: string;
  description: string | null;
  iconUrl: string;
  price: number;
  discountPercent: number | null;
  onClick: () => void;
}

export function ShopItemCard({
  name,
  description,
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
      className="flex flex-col items-center bg-[#0a1a3a]/80 border border-[rgba(107,188,243,0.7)] rounded-[6px] p-4 cursor-pointer hover:border-[rgba(107,188,243,1)] hover:bg-[#0e2148]/90 transition-all group text-left w-full"
    >
      {/* Item icon */}
      <div className="w-[45px] h-[45px] mb-3 flex items-center justify-center">
        <Image
          src={iconUrl}
          alt={name}
          width={45}
          height={45}
          unoptimized
          className="object-contain"
        />
      </div>

      {/* Item name */}
      <h3 className="text-white font-bold text-[14px] lg:text-[16px] text-center leading-tight mb-1 line-clamp-2 w-full">
        {name}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-[#a4b4cb] text-[11px] lg:text-[12px] text-center line-clamp-2 mb-3 w-full">
          {description}
        </p>
      )}

      {/* Separator */}
      <div className="w-full h-px bg-[rgba(107,188,243,0.3)] my-2" />

      {/* Price */}
      <div className="flex items-center gap-1.5 mt-1">
        {hasDiscount && (
          <span className="text-[#6b7a99] text-[12px] line-through">
            {price}
          </span>
        )}
        <Image src={imgIconCoins} alt="" width={14} height={14} unoptimized />
        <span className="text-[#9cc7ff] font-semibold text-[14px] lg:text-[16px]">
          {discountedPrice}
        </span>
      </div>
    </button>
  );
}
