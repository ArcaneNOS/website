"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { useAuth } from "@/features/auth/auth-provider";
import { ShopCategoryTabs } from "@/features/shop/components/shop-category-tabs";
import { ShopSearchBar } from "@/features/shop/components/shop-search-bar";
import {
  ShopItemGrid,
  getDiscountedPrice,
  type ShopItemWithInfo,
} from "@/features/shop/components/shop-item-grid";
import { ShopItemDialog } from "@/features/shop/components/shop-item-dialog";
import { ShopCartDialog } from "@/features/shop/components/shop-cart-dialog";
import { ShopCartDock } from "@/features/shop/components/shop-cart-dock";
import { ShopCoinTopUpDialog } from "@/features/shop/components/shop-coin-top-up-dialog";
import { ShopPagination } from "@/features/shop/components/shop-pagination";
import {
  imgRectangle,
  imgShopBg,
  imgShopIconCart,
} from "@/lib/assets";
import {
  DEFAULT_SHOP_CATALOG_LIMIT,
  getShopItemRecommendationLabelKey,
  getShopItemTotalPages,
  paginateShopItems,
  sortRecommendedShopItems,
  sortPetsPartnersShopItems,
  sortShopItemsForDefaultPage,
} from "@/features/shop/shop-display";
import {
  clearPendingShopDirectPurchase,
  createPendingShopDirectPurchase,
  findCoinPackageForBalance,
  readPendingShopDirectPurchase,
  writePendingShopDirectPurchase,
  type PendingShopDirectPurchase,
} from "@/features/shop/shop-direct-purchase";
import {
  areStarterPackFairiesEqual,
  isStarterPackVnum,
  STARTER_PACK_FAIRY_SELECTION_COUNT,
} from "@/features/shop/starter-pack-fairies";
import { useCheckout, usePackages } from "@/features/billing/use-buy-coins";
import { useCategories, usePurchase, useShopItems } from "@/features/shop/use-shop";
import { useSessionCart } from "@/features/shop/use-session-cart";
import { trackShopEvent } from "@/features/shop/shop-api";
import type { CoinPackage } from "@/features/billing/types";

const ITEMS_PER_PAGE = 10;
const RECOMMENDED_SHOP_TAB = "__recommended__";
const PETS_PARTNERS_SHOP_TAB = "pets-partners";

interface DirectTopUpRequest {
  source: "direct";
  item: ShopItemWithInfo;
  quantity: number;
  characterId: number;
  selectedFairies?: number[];
  totalPrice: number;
  missingCoins: number;
  packageToBuy: CoinPackage | null;
}

interface CartTopUpRequest {
  source: "cart";
  totalPrice: number;
  missingCoins: number;
  packageToBuy: CoinPackage | null;
}

type TopUpRequest = DirectTopUpRequest | CartTopUpRequest;

export default function ShopPage() {
  const t = useTranslations("shop");
  const locale = useLocale();
  const { user } = useAuthGuard();
  const { refreshUser } = useAuth();
  const accountId = user?.accountId ?? null;

  const [selectedCategory, setSelectedCategory] = useState<string | null>(RECOMMENDED_SHOP_TAB);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<ShopItemWithInfo | null>(null);
  const [cart, setCart] = useSessionCart(accountId);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  const [directPurchaseError, setDirectPurchaseError] = useState<string | null>(null);
  const [topUpRequest, setTopUpRequest] = useState<TopUpRequest | null>(null);
  const [topUpError, setTopUpError] = useState<string | null>(null);
  const [pendingPurchase, setPendingPurchase] = useState<PendingShopDirectPurchase | null>(null);
  const [pendingPurchaseError, setPendingPurchaseError] = useState<string | null>(null);
  const [pendingCompletionLoading, setPendingCompletionLoading] = useState(false);
  const { trigger: doPurchase, isMutating: purchaseLoading } = usePurchase();
  const { packages } = usePackages();
  const { trigger: doCheckout, isMutating: checkoutLoading } = useCheckout();
  const normalizedSearchQuery = searchQuery.trim();
  const isRecommendedCatalogView =
    selectedCategory === RECOMMENDED_SHOP_TAB && normalizedSearchQuery.length === 0;
  const isAllCatalogView = selectedCategory === null && normalizedSearchQuery.length === 0;
  const isPetsPartnersCatalogView =
    selectedCategory === PETS_PARTNERS_SHOP_TAB && normalizedSearchQuery.length === 0;
  const isDefaultCatalogView = isRecommendedCatalogView || isAllCatalogView;
  const isLocallyPaginatedCatalogView = isDefaultCatalogView || isPetsPartnersCatalogView;
  const apiCategory =
    selectedCategory && selectedCategory !== RECOMMENDED_SHOP_TAB
      ? selectedCategory
      : undefined;

  const { categories } = useCategories();
  const {
    items,
    totalItems: serverTotalItems,
    totalPages: serverTotalPages,
    isLoading,
  } = useShopItems(
    {
      category: apiCategory,
      search: normalizedSearchQuery || undefined,
      page: isLocallyPaginatedCatalogView ? 1 : page,
      limit: isLocallyPaginatedCatalogView ? DEFAULT_SHOP_CATALOG_LIMIT : ITEMS_PER_PAGE,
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
    () => {
      if (isRecommendedCatalogView) return sortRecommendedShopItems(items);
      if (isAllCatalogView) return sortShopItemsForDefaultPage(items);
      if (isPetsPartnersCatalogView) return sortPetsPartnersShopItems(items);
      return items;
    },
    [isAllCatalogView, isPetsPartnersCatalogView, isRecommendedCatalogView, items],
  );
  const visibleItems = useMemo(
    () =>
      isLocallyPaginatedCatalogView
        ? paginateShopItems(rankedItems, page, ITEMS_PER_PAGE)
        : rankedItems,
    [isLocallyPaginatedCatalogView, page, rankedItems],
  );
  const totalPages = isLocallyPaginatedCatalogView
    ? getShopItemTotalPages(rankedItems.length, ITEMS_PER_PAGE)
    : serverTotalPages;
  const totalItems = isLocallyPaginatedCatalogView ? rankedItems.length : serverTotalItems;
  const firstVisibleItem =
    totalItems === 0 ? 0 : Math.min(totalItems, (page - 1) * ITEMS_PER_PAGE + 1);
  const lastVisibleItem =
    totalItems === 0 ? 0 : Math.min(totalItems, firstVisibleItem + visibleItems.length - 1);

  useEffect(() => {
    if (accountId == null) return;

    void trackShopEvent({
      eventType: "shop_viewed",
      metadata: {
        accountId,
        locale,
      },
    });
  }, [accountId, locale]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setPendingPurchase(readPendingShopDirectPurchase());
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const clearCartError = useCallback(() => {
    setCartError(null);
    setDirectPurchaseError(null);
    setTopUpError(null);
    setPendingPurchaseError(null);
  }, []);

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  const getRecommendationBadge = useCallback(
    (item: ShopItemWithInfo) => {
      const labelKey = getShopItemRecommendationLabelKey(item);
      return labelKey ? t(labelKey) : null;
    },
    [t],
  );

  const handleAddToCart = useCallback(
    (item: ShopItemWithInfo, quantity: number, characterId: number | null, selectedFairies?: number[]) => {
      clearCartError();
      const starterPackSelectedFairies = isStarterPackVnum(item.vnum) ? selectedFairies : undefined;
      if (
        isStarterPackVnum(item.vnum) &&
        starterPackSelectedFairies?.length !== STARTER_PACK_FAIRY_SELECTION_COUNT
      ) {
        setDirectPurchaseError(t("starterPackSelectionRequired"));
        return;
      }

      setCart((current) => {
        const existing = current[item.id];
        const canMerge =
          !isStarterPackVnum(item.vnum) ||
          areStarterPackFairiesEqual(existing?.selectedFairies, starterPackSelectedFairies);

        return {
          ...current,
          [item.id]: {
            item,
            quantity: canMerge ? (existing?.quantity ?? 0) + quantity : quantity,
            characterId: characterId ?? existing?.characterId ?? null,
            selectedFairies: starterPackSelectedFairies,
          },
        };
      });
      setSelectedItem(null);
    },
    [clearCartError, setCart, t],
  );

  const handleDirectPurchase = useCallback(async (
    item: ShopItemWithInfo,
    quantity: number,
    characterId: number,
    totalPrice: number,
    selectedFairies?: number[],
  ) => {
    clearCartError();
    setTopUpError(null);
    const starterPackSelectedFairies = isStarterPackVnum(item.vnum) ? selectedFairies : undefined;
    if (
      isStarterPackVnum(item.vnum) &&
      starterPackSelectedFairies?.length !== STARTER_PACK_FAIRY_SELECTION_COUNT
    ) {
      setDirectPurchaseError(t("starterPackSelectionRequired"));
      return;
    }

    if (userCoins < totalPrice) {
      const packageToBuy = findCoinPackageForBalance(packages, userCoins, totalPrice);
      if (!packageToBuy) {
        setDirectPurchaseError(t("topUpNoPackage"));
        return;
      }

      setTopUpRequest({
        source: "direct",
        item,
        quantity,
        characterId,
        selectedFairies: starterPackSelectedFairies,
        totalPrice,
        missingCoins: Math.ceil(totalPrice - userCoins),
        packageToBuy,
      });
      return;
    }

    try {
      const result = await doPurchase({
        vnum: item.vnum,
        characterId,
        quantity,
        selectedFairies: starterPackSelectedFairies,
      });

      if (!result.success) {
        setDirectPurchaseError(result.error || t("purchaseError"));
        return;
      }

      setSelectedItem(null);
      await refreshUser();
    } catch {
      setDirectPurchaseError(t("purchaseError"));
    }
  }, [clearCartError, doPurchase, packages, refreshUser, t, userCoins]);

  const handleTopUpCheckout = useCallback(async () => {
    if (!topUpRequest?.packageToBuy) return;

    void trackShopEvent({
      eventType: "buy_coins_clicked",
      metadata: {
        source: topUpRequest.source === "cart" ? "cart_top_up" : "shop_top_up",
        provider: "stripe",
        packageCount: 1,
        packageId: topUpRequest.packageToBuy.id,
        totalPriceCents: topUpRequest.packageToBuy.priceCents,
        missingCoins: topUpRequest.missingCoins,
      },
    });

    setDirectPurchaseError(null);
    setTopUpError(null);

    try {
      const result = await doCheckout({
        items: [{ packageId: topUpRequest.packageToBuy.id, quantity: 1 }],
        provider: "stripe",
      });

      if (!result.success) {
        setTopUpError(result.error || t("topUpCheckoutError"));
        return;
      }

      if (result.url) {
        if (topUpRequest.source === "direct") {
          writePendingShopDirectPurchase(createPendingShopDirectPurchase(topUpRequest));
          setPendingPurchase(readPendingShopDirectPurchase());
        }

        window.location.href = result.url;
        return;
      }

      setTopUpError(t("topUpCheckoutError"));
    } catch {
      setTopUpError(t("topUpCheckoutError"));
    }
  }, [doCheckout, t, topUpRequest]);

  const handleCompletePendingPurchase = useCallback(async () => {
    if (!pendingPurchase) return;

    clearCartError();

    if (userCoins < pendingPurchase.totalPrice) {
      setPendingPurchaseError(t("pendingPurchaseWaiting"));
      return;
    }

    setPendingCompletionLoading(true);

    try {
      const result = await doPurchase({
        vnum: pendingPurchase.vnum,
        characterId: pendingPurchase.characterId,
        quantity: pendingPurchase.quantity,
        selectedFairies: pendingPurchase.selectedFairies,
      });

      if (!result.success) {
        setPendingPurchaseError(result.error || t("purchaseError"));
        return;
      }

      clearPendingShopDirectPurchase();
      setPendingPurchase(null);
      await refreshUser();
    } catch {
      setPendingPurchaseError(t("purchaseError"));
    } finally {
      setPendingCompletionLoading(false);
    }
  }, [clearCartError, doPurchase, pendingPurchase, refreshUser, t, userCoins]);

  const handleDismissPendingPurchase = useCallback(() => {
    clearPendingShopDirectPurchase();
    setPendingPurchase(null);
    setPendingPurchaseError(null);
  }, []);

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
      const packageToBuy = findCoinPackageForBalance(packages, userCoins, cartTotal);
      if (!packageToBuy) {
        setCartError(t("topUpNoPackage"));
        return;
      }

      setTopUpRequest({
        source: "cart",
        totalPrice: cartTotal,
        missingCoins: Math.ceil(cartTotal - userCoins),
        packageToBuy,
      });
      return;
    }

    const missingCharacter = cartEntries.some((entry) => !entry.characterId);

    if (missingCharacter) {
      setCartError(t("noCharacterSelected"));
      return;
    }

    const missingStarterPackFairies = cartEntries.some(
      (entry) =>
        isStarterPackVnum(entry.item.vnum) &&
        entry.selectedFairies?.length !== STARTER_PACK_FAIRY_SELECTION_COUNT,
    );

    if (missingStarterPackFairies) {
      setCartError(t("starterPackSelectionRequired"));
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
          selectedFairies: entry.selectedFairies,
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
  }, [cartEntries, cartTotal, clearCartError, doPurchase, packages, refreshUser, setCart, t, userCoins]);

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
          {pendingPurchase && (
            <div className="mb-5 rounded-[10px] border border-[#2f7bd5]/60 bg-[#07183a]/90 px-4 py-4 shadow-[0_12px_28px_rgba(0,8,24,0.22)] sm:px-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-white">
                    {t("pendingPurchaseTitle")}
                  </p>
                  <p className="mt-1 text-[13px] font-semibold leading-[1.45] text-[#a4b4cb]">
                    {t("pendingPurchaseBody", { item: pendingPurchase.itemName })}
                  </p>
                  {pendingPurchaseError && (
                    <p className="mt-2 text-[13px] font-semibold text-red-200">
                      {pendingPurchaseError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    disabled={pendingCompletionLoading}
                    onClick={handleCompletePendingPurchase}
                    className="h-[38px] cursor-pointer rounded-[7px] bg-[#5c94db] px-4 text-[12px] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#487ec1] disabled:cursor-default disabled:opacity-70"
                  >
                    {pendingCompletionLoading ? t("pendingPurchaseCompleting") : t("pendingPurchaseComplete")}
                  </button>
                  <Link
                    href="/buy-coins"
                    className="h-[38px] rounded-[7px] border border-[#2f7bd5]/55 px-4 py-[11px] text-center text-[12px] font-bold uppercase leading-none text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
                  >
                    {t("insufficientCoinsBuyCoins")}
                  </Link>
                  <button
                    type="button"
                    disabled={pendingCompletionLoading}
                    onClick={handleDismissPendingPurchase}
                    className="h-[38px] cursor-pointer rounded-[7px] border border-[#2f7bd5]/55 px-4 text-[12px] font-bold uppercase text-[#a4b4cb] transition-colors hover:bg-[#12336b] disabled:cursor-default disabled:opacity-70"
                  >
                    {t("pendingPurchaseDismiss")}
                  </button>
                </div>
              </div>
            </div>
          )}

          <ShopCategoryTabs
            categories={categories}
            activeSlug={selectedCategory}
            recommendedSlug={RECOMMENDED_SHOP_TAB}
            recommendedLabel={t("recommended")}
            allLabel={t("all")}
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
              getItemBadge={isRecommendedCatalogView ? getRecommendationBadge : undefined}
            />
          </div>

          <ShopPagination
            page={page}
            totalPages={totalPages}
            itemRangeLabel={t("itemRange", {
              start: firstVisibleItem,
              end: lastVisibleItem,
              total: totalItems,
            })}
            statusLabel={t("pageStatus", { page, totalPages })}
            firstLabel={t("firstPage")}
            previousLabel={t("previousPage")}
            nextLabel={t("nextPage")}
            lastLabel={t("lastPage")}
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
          key={selectedItem?.id ?? "closed"}
          item={selectedItem}
          open={selectedItem !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
          characters={user.characters ?? []}
          onAddToCart={handleAddToCart}
          onBuyNow={handleDirectPurchase}
          directPurchaseLoading={purchaseLoading}
          directPurchaseError={directPurchaseError}
          t={t}
        />
        <ShopCartDialog
          open={cartOpen}
          onOpenChange={handleCartOpenChange}
          entries={cartEntries}
          characters={user.characters ?? []}
          loading={purchaseLoading}
          error={cartError}
          onQuantityChange={handleCartQuantityChange}
          onRemove={handleRemoveFromCart}
          onValidate={handleValidateCart}
          t={t}
        />
        <ShopCoinTopUpDialog
          open={topUpRequest !== null}
          onOpenChange={(open) => {
            if (!open) {
              setTopUpRequest(null);
              setTopUpError(null);
            }
          }}
          packageToBuy={topUpRequest?.packageToBuy ?? null}
          missingCoins={topUpRequest?.missingCoins ?? 0}
          loading={checkoutLoading}
          error={topUpError}
          onConfirm={handleTopUpCheckout}
          t={t}
        />
      </div>
    </div>
  );
}
