import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import {
  fetchCategories,
  fetchItemInfo,
  getItems,
  purchase,
} from "@/features/shop/shop-api";
import type { ShopItemWithInfo } from "@/features/shop/components/shop-item-grid";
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
      const data = await getItems({ ...params!, lang: locale });
      const enriched: ShopItemWithInfo[] = await Promise.all(
        data.items.map(async (item) => {
          if (item.name && typeof item.iconId === "number") {
            return {
              ...item,
              name: item.name,
              description: item.description || null,
              iconUrl: item.iconUrl || getItemIconUrl(item.iconId),
            };
          }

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
              name: item.name || `Item #${item.vnum}`,
              description: item.description || null,
              iconUrl: item.iconUrl || getItemIconUrl(item.iconId),
            };
          }
        }),
      );

      return {
        items: enriched,
        totalItems: data.pagination.total,
        totalPages: data.pagination.totalPages,
      };
    },
  );

  return {
    items: data?.items ?? [],
    totalItems: data?.totalItems ?? 0,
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
        arg: { vnum: number; characterId: number; quantity: number; selectedFairies?: number[] };
      },
    ) => purchase(arg.vnum, arg.characterId, arg.quantity, arg.selectedFairies),
  );
}
