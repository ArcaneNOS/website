"use client";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ShopItemCard } from "@/features/shop/components/shop-item-card";
import { formatShopItemName } from "@/features/shop/shop-display";

export function getDiscountedPrice(price: number, discountPercent: number | null): number {
  return discountPercent && discountPercent > 0
    ? Math.round(price * (1 - discountPercent / 100))
    : price;
}

export interface ShopItemWithInfo {
  id: number;
  vnum: number;
  price: number;
  categoryId: number;
  quantity: number;
  sortOrder: number;
  isFeatured: boolean;
  discountPercent: number | null;
  name: string;
  description: string | null;
  iconUrl: string;
}

interface ShopItemGridProps {
  items: ShopItemWithInfo[];
  onItemClick: (item: ShopItemWithInfo) => void;
  loading: boolean;
  emptyMessage?: string;
  getItemBadge?: (item: ShopItemWithInfo) => string | null | undefined;
}

export function ShopItemGrid({
  items,
  onItemClick,
  loading,
  emptyMessage = "No items found",
  getItemBadge,
}: ShopItemGridProps) {
  if (loading) {
    return (
      <div className="flex min-h-[463px] items-center justify-center py-16">
        <LoadingSpinner />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[463px] items-center justify-center py-16">
        <p className="text-[16px] font-semibold text-[#2e3a6b]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid justify-center gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(5,261px)] xl:justify-start xl:gap-x-[51px] xl:gap-y-[25px]">
      {items.map((item) => (
        <ShopItemCard
          key={item.id}
          name={formatShopItemName(item.name, item.quantity)}
          iconUrl={item.iconUrl}
          price={item.price}
          discountPercent={item.discountPercent}
          badge={getItemBadge?.(item)}
          onClick={() => onItemClick(item)}
        />
      ))}
    </div>
  );
}
