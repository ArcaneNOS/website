"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useAuth } from "@/components/providers/auth-provider";
import { ShopCategoryTabs } from "@/components/shop/shop-category-tabs";
import { ShopSearchBar } from "@/components/shop/shop-search-bar";
import {
  ShopItemGrid,
  getDiscountedPrice,
  type ShopItemWithInfo,
} from "@/components/shop/shop-item-grid";
import { ShopItemDialog } from "@/components/shop/shop-item-dialog";
import { ShopCartDialog } from "@/components/shop/shop-cart-dialog";
import { ShopCartDock } from "@/components/shop/shop-cart-dock";
import { ShopPagination } from "@/components/shop/shop-pagination";
import {
  imgRectangle,
  imgShopBg,
  imgShopIconCart,
} from "@/lib/assets";
import {
  DEFAULT_SHOP_CATALOG_LIMIT,
  getShopItemTotalPages,
  paginateShopItems,
  sortShopItemsForDefaultPage,
} from "@/lib/shop-display";
import { useCategories, usePurchase, useShopItems } from "@/hooks/use-shop";
import { useSessionCart } from "@/hooks/use-session-cart";

const ITEMS_PER_PAGE = 10;

export default function ShopPage() {
  const t = useTranslations("shop");
  const locale = useLocale();
  const { user } = useAuthGuard();
  const { refreshUser } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<ShopItemWithInfo | null>(null);
  const [cart, setCart] = useSessionCart(user?.accountId ?? null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  const [cartErrorAction, setCartErrorAction] = useState<{
    href: string;
    label: string;
  } | null>(null);
  const { trigger: doPurchase, isMutating: purchaseLoading } = usePurchase();
  const normalizedSearchQuery = searchQuery.trim();
  const isDefaultCatalogView = selectedCategory === null && normalizedSearchQuery.length === 0;

  const { categories } = useCategories();
  const {
    items,
    totalPages: serverTotalPages,
    isLoading,
  } = useShopItems(
    {
      category: selectedCategory || undefined,
      search: normalizedSearchQuery || undefined,
      page: isDefaultCatalogView ? 1 : page,
      limit: isDefaultCatalogView ? DEFAULT_SHOP_CATALOG_LIMIT : ITEMS_PER_PAGE,
    },
    locale,
  );

  const userCoins = user?.coins ?? 0;
  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const cartItemCount = cartEntries.length;
  const cartTotal = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) =>
          sum +
          getDiscountedPrice(entry.item.price, entry.item.discountPercent) *
            entry.quantity,
        0,
      ),
    [cartEntries],
  );
  const rankedItems = useMemo(
    () => (isDefaultCatalogView ? sortShopItemsForDefaultPage(items) : items),
    [isDefaultCatalogView, items],
  );
  const visibleItems = useMemo(
    () =>
      isDefaultCatalogView
        ? paginateShopItems(rankedItems, page, ITEMS_PER_PAGE)
        : rankedItems,
    [isDefaultCatalogView, page, rankedItems],
  );
  const totalPages = isDefaultCatalogView
    ? getShopItemTotalPages(rankedItems.length, ITEMS_PER_PAGE)
    : serverTotalPages;

  const clearCartError = useCallback(() => {
    setCartError(null);
    setCartErrorAction(null);
  }, []);

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  const handleAddToCart = useCallback(
    (item: ShopItemWithInfo, quantity: number, characterId: number | null) => {
      clearCartError();
      setCart((current) => {
        const existing = current[item.id];

        return {
          ...current,
          [item.id]: {
            item,
            quantity: (existing?.quantity ?? 0) + quantity,
            characterId: characterId ?? existing?.characterId ?? null,
          },
        };
      });
      setSelectedItem(null);
    },
    [clearCartError, setCart],
  );

  const handleCartQuantityChange = useCallback((itemId: number, delta: number) => {
    clearCartError();
    setCart((current) => {
      const existing = current[itemId];
      if (!existing) return current;

      const nextQuantity = existing.quantity + delta;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[itemId];
        return next;
      }

      return {
        ...current,
        [itemId]: {
          ...existing,
          quantity: nextQuantity,
        },
      };
    });
  }, [clearCartError, setCart]);

  const handleRemoveFromCart = useCallback((itemId: number) => {
    clearCartError();
    setCart((current) => {
      const next = { ...current };
      delete next[itemId];
      return next;
    });
  }, [clearCartError, setCart]);

  const handleValidateCart = useCallback(async () => {
    clearCartError();

    if (cartEntries.length === 0) return;

    if (userCoins < cartTotal) {
      setCartError(t("insufficientCoins"));
      setCartErrorAction({
        href: "/buy-coins",
        label: t("insufficientCoinsBuyCoins"),
      });
      return;
    }

    const missingCharacter = cartEntries.some((entry) => !entry.characterId);

    if (missingCharacter) {
      setCartError(t("noCharacterSelected"));
      return;
    }

    try {
      for (const entry of cartEntries) {
        if (!entry.characterId) {
          setCartError(t("noCharacterSelected"));
          return;
        }

        const result = await doPurchase({
          vnum: entry.item.vnum,
          characterId: entry.characterId,
          quantity: entry.quantity,
        });

        if (!result.success) {
          setCartError(result.error || t("purchaseError"));
          return;
        }
      }

      setCart({});
      setCartOpen(false);
      await refreshUser();
    } catch {
      setCartError(t("purchaseError"));
    }
  }, [cartEntries, cartTotal, clearCartError, doPurchase, refreshUser, setCart, t, userCoins]);

  const handleCartOpenChange = useCallback(
    (open: boolean) => {
      setCartOpen(open);
      if (open) clearCartError();
    },
    [clearCartError],
  );

  if (!user) return <ProtectedRouteFallback />;

  return (
    <div
      className={`flex-1 bg-[#001030] bg-cover bg-top bg-no-repeat px-4 pt-[92px] sm:pt-[116px] lg:px-8 ${
        cartItemCount > 0 ? "pb-[132px] lg:pb-16" : "pb-16"
      }`}
      style={{ backgroundImage: `url(${imgRectangle})` }}
    >
      <div className="mx-auto flex w-full max-w-[1854px] flex-col items-center">
        <div className="mb-10 mt-4 text-center sm:mb-[62px]">
          <h1 className="text-[34px] font-semibold leading-tight text-white sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-white sm:text-[16px]">
            {t("subtitle")}
          </p>
        </div>

        <section
          className="relative w-full overflow-visible rounded-[16px] border-[7px] border-[#9cc7ff] bg-[#cad3e1] p-5 shadow-[inset_0_0_0_1px_#323d68] sm:p-8 lg:min-h-[836px] lg:px-[117px] lg:pb-[77px] lg:pt-[139px]"
          style={{
            backgroundImage: `url(${imgShopBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <ShopCategoryTabs
            categories={categories}
            activeSlug={selectedCategory}
            onSelect={handleCategoryChange}
          />

          <div className="sticky top-[74px] z-30 mt-[19px] w-full shadow-[0_8px_18px_rgba(0,16,48,0.16)] lg:static lg:z-auto lg:w-[960px] lg:shadow-none">
            <div className="flex w-full flex-row items-center overflow-visible rounded-[8px] bg-[#cad3e1]">
              <ShopSearchBar
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t("searchPlaceholder")}
                clearLabel={t("clearSearch")}
                className="min-w-0 flex-1"
                inputClassName="rounded-r-none bg-transparent"
              />
              <button
                type="button"
                aria-label={t("cartButtonLabel", { count: cartItemCount })}
                onClick={() => setCartOpen(true)}
                className="relative flex h-[42px] w-[55px] shrink-0 cursor-pointer items-center justify-center rounded-r-[8px] border-l border-[#b5c1d4] bg-transparent transition-colors hover:bg-[#d8dfeb]"
              >
                <Image
                  src={imgShopIconCart}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="h-[18px] w-[18px] object-contain"
                />
                {cartItemCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#5c94db] px-[4px] text-[10px] font-bold leading-none text-white">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 lg:mt-[28px]">
            <ShopItemGrid
              items={visibleItems}
              onItemClick={setSelectedItem}
              loading={isLoading}
              emptyMessage={t("noItems")}
            />
          </div>

          <ShopPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </section>

        <ShopCartDock
          count={cartItemCount}
          total={cartTotal}
          onOpen={() => setCartOpen(true)}
          t={t}
        />

        <ShopItemDialog
          item={selectedItem}
          open={selectedItem !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
          characters={user.characters ?? []}
          onAddToCart={handleAddToCart}
          t={t}
        />
        <ShopCartDialog
          open={cartOpen}
          onOpenChange={handleCartOpenChange}
          entries={cartEntries}
          characters={user.characters ?? []}
          loading={purchaseLoading}
          error={cartError}
          errorAction={cartErrorAction}
          onQuantityChange={handleCartQuantityChange}
          onRemove={handleRemoveFromCart}
          onValidate={handleValidateCart}
          t={t}
        />
      </div>
    </div>
  );
}
