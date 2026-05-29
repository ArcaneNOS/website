import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import {
  fetchCategories,
  getItems,
  fetchItemInfo,
  purchase,
} from "@/services/shop.service";
import type { ShopItemWithInfo } from "@/components/shop/shop-item-grid";
import { getItemIconUrl } from "@/lib/item-icons";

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
              iconUrl: getItemIconUrl(info.item?.iconId),
            };
          } catch {
            return {
              ...item,
              name: `Item #${item.vnum}`,
              description: null,
              iconUrl: getItemIconUrl(0),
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
