import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import {
  fetchCategories,
  getItems,
  fetchItemInfo,
  purchase,
} from "@/services/shop.service";
import type { ShopItemWithInfo } from "@/components/shop/shop-item-grid";

const ICON_BASE_URL = "https://nosapki.com/images/items";

export function useCategories(enabled = true) {
  const { data, error, isLoading } = useSWR(
    enabled ? ["shop", "categories"] : null,
    fetchCategories,
  );

  return {
    categories: data?.categories ?? [],
    isLoading,
    error,
  };
}

export function useShopItems(
  params: {
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  } | null,
  locale: string,
) {
  const { data, error, isLoading } = useSWR(
    params ? ["shop", "items", params, locale] : null,
    async () => {
      const data = await getItems(params!);

      const enriched: ShopItemWithInfo[] = await Promise.all(
        data.items.map(async (item) => {
          try {
            const info = await fetchItemInfo(item.vnum, locale);
            return {
              ...item,
              name: info.item?.name || `Item #${item.vnum}`,
              description: info.item?.description || null,
              iconUrl: info.item?.iconId
                ? `${ICON_BASE_URL}/${info.item.iconId}.png`
                : `${ICON_BASE_URL}/0.png`,
            };
          } catch {
            return {
              ...item,
              name: `Item #${item.vnum}`,
              description: null,
              iconUrl: `${ICON_BASE_URL}/0.png`,
            };
          }
        }),
      );

      return {
        items: enriched,
        totalPages: data.pagination.totalPages,
      };
    },
  );

  return {
    items: data?.items ?? [],
    totalPages: data?.totalPages ?? 1,
    isLoading,
    error,
  };
}

export function usePurchase() {
  return useSWRMutation(
    ["shop", "purchase"],
    (
      _key: string[],
      {
        arg,
      }: {
        arg: { vnum: number; characterId: number; quantity: number };
      },
    ) => purchase(arg.vnum, arg.characterId, arg.quantity),
  );
}
