"use client";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ShopItemCard } from "@/components/shop/shop-item-card";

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
}

export function ShopItemGrid({
  items,
  onItemClick,
  loading,
  emptyMessage = "No items found",
}: ShopItemGridProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-[#a4b4cb] text-[16px]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-5 lg:gap-x-[51px] lg:gap-y-[25px]">
      {items.map((item) => (
        <ShopItemCard
          key={item.id}
          name={item.name}
          description={item.description}
          iconUrl={item.iconUrl}
          price={item.price}
          discountPercent={item.discountPercent}
          onClick={() => onItemClick(item)}
        />
      ))}
    </div>
  );
}
