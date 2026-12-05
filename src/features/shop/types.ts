export interface ShopCategory {
  id: number;
  slug: string;
  name: string;
  icon: string | null;
}

export interface ShopCategoriesResponse {
  categories: ShopCategory[];
}

export interface ShopItem {
  id: number;
  vnum: number;
  price: number;
  categoryId: number;
  quantity: number;
  sortOrder: number;
  isFeatured: boolean;
  discountPercent: number | null;
  name?: string | null;
  description?: string | null;
  iconId?: number | null;
  iconUrl?: string | null;
}

export interface ShopItemsResponse {
  items: ShopItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PurchaseResponse {
  success: boolean;
  error: string | null;
  itemName: string | null;
  quantity: number;
  totalCost: number;
  newBalance: number;
}
