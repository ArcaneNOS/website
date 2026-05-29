"use client";

import { useState, useCallback, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useAuth } from "@/components/providers/auth-provider";
import { ShopCategoryTabs } from "@/components/shop/shop-category-tabs";
import { ShopSearchBar } from "@/components/shop/shop-search-bar";
import { ShopFilters } from "@/components/shop/shop-filters";
import { ShopItemGrid, type ShopItemWithInfo } from "@/components/shop/shop-item-grid";
import { ShopItemDialog } from "@/components/shop/shop-item-dialog";
import { ShopPagination } from "@/components/shop/shop-pagination";
import type { ShopCategory, Character } from "@/types/api";
import { imgRectangle } from "@/lib/assets";
import { useCategories, useShopItems, usePurchase } from "@/hooks/use-shop";

const ITEMS_PER_PAGE = 20;
const ICON_BASE_URL = "https://nosapki.com/images/items";

// ── Temporary mock data (remove when backend has real data) ──
const MOCK_CATEGORIES: ShopCategory[] = [
  { id: 1, slug: "general", name: "General", icon: null },
  { id: 2, slug: "pets", name: "Pets & Partners", icon: null },
  { id: 3, slug: "qol", name: "QOL", icon: null },
  { id: 4, slug: "random-boxes", name: "Random Boxes", icon: null },
  { id: 5, slug: "cosmetics", name: "Cosmetics", icon: null },
  { id: 6, slug: "misc", name: "Misc", icon: null },
];

const MOCK_ITEMS: ShopItemWithInfo[] = [
  { id: 1, vnum: 1001, price: 500, categoryId: 1, quantity: 1, sortOrder: 1, isFeatured: true, discountPercent: null, name: "Angel Wings", description: "Majestic wings that glow with divine light", iconUrl: `${ICON_BASE_URL}/2282.png` },
  { id: 2, vnum: 1002, price: 300, categoryId: 1, quantity: 1, sortOrder: 2, isFeatured: false, discountPercent: 20, name: "Speed Booster", description: "Increases movement speed by 20% for 30 min", iconUrl: `${ICON_BASE_URL}/2429.png` },
  { id: 3, vnum: 1003, price: 1200, categoryId: 2, quantity: 1, sortOrder: 3, isFeatured: true, discountPercent: null, name: "Shadow Wolf Pet", description: "A loyal companion that fights by your side", iconUrl: `${ICON_BASE_URL}/2500.png` },
  { id: 4, vnum: 1004, price: 150, categoryId: 3, quantity: 10, sortOrder: 4, isFeatured: false, discountPercent: null, name: "Inventory Expansion", description: "Adds 12 extra inventory slots permanently", iconUrl: `${ICON_BASE_URL}/1904.png` },
  { id: 5, vnum: 1005, price: 800, categoryId: 4, quantity: 1, sortOrder: 5, isFeatured: false, discountPercent: 10, name: "Mystery Box Gold", description: "Contains rare items and exclusive rewards", iconUrl: `${ICON_BASE_URL}/302.png` },
  { id: 6, vnum: 1006, price: 2000, categoryId: 5, quantity: 1, sortOrder: 6, isFeatured: true, discountPercent: null, name: "Dragon Mount Skin", description: "Transform your mount into a fearsome dragon", iconUrl: `${ICON_BASE_URL}/2511.png` },
  { id: 7, vnum: 1007, price: 350, categoryId: 6, quantity: 5, sortOrder: 7, isFeatured: false, discountPercent: null, name: "Resurrection Scroll", description: "Instantly resurrect on the spot without penalty", iconUrl: `${ICON_BASE_URL}/1010.png` },
  { id: 8, vnum: 1008, price: 600, categoryId: 1, quantity: 1, sortOrder: 8, isFeatured: false, discountPercent: 15, name: "Demon Aura", description: "Dark aura effect surrounding your character", iconUrl: `${ICON_BASE_URL}/2285.png` },
  { id: 9, vnum: 1009, price: 450, categoryId: 2, quantity: 1, sortOrder: 9, isFeatured: false, discountPercent: null, name: "Phoenix Companion", description: "A fiery bird that provides passive healing", iconUrl: `${ICON_BASE_URL}/2513.png` },
  { id: 10, vnum: 1010, price: 100, categoryId: 3, quantity: 20, sortOrder: 10, isFeatured: false, discountPercent: null, name: "Blessing of Protection", description: "Reduces damage taken by 10% for 1 hour", iconUrl: `${ICON_BASE_URL}/2070.png` },
];
const MOCK_CHARACTERS: Character[] = [
  { id: 1, name: "ArcaneAdmin", level: 99, class: "Swordsman", gender: "Male", heroLevel: 50, reputation: 50000 },
  { id: 2, name: "DarkMage", level: 88, class: "Mage", gender: "Female", heroLevel: 30, reputation: 32000 },
  { id: 3, name: "ShadowArcher", level: 75, class: "Archer", gender: "Male", heroLevel: 20, reputation: 18000 },
];

const USE_MOCK = true; // ← set to false to use real backend
// ── End mock data ──

export default function ShopPage() {
  const t = useTranslations("shop");
  const locale = useLocale();
  const { user } = useAuthGuard();
  const characters = user?.characters ?? [];
  const { refreshUser } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("best");
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<ShopItemWithInfo | null>(null);
  const [purchaseMessage, setPurchaseMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // SWR hooks for real data (disabled when using mock)
  const { categories: realCategories } = useCategories(!USE_MOCK);
  const {
    items: realItems,
    totalPages: realTotalPages,
    isLoading: realLoading,
  } = useShopItems(
    USE_MOCK
      ? null
      : {
          category: selectedCategory || undefined,
          search: searchQuery || undefined,
          page,
          limit: ITEMS_PER_PAGE,
        },
    locale,
  );

  const { trigger: doPurchase, isMutating: purchaseLoading } = usePurchase();

  // Mock data filtering
  const mockItems = useMemo(() => {
    if (!USE_MOCK) return [];
    let filtered = [...MOCK_ITEMS];
    if (selectedCategory) {
      const cat = MOCK_CATEGORIES.find((c) => c.slug === selectedCategory);
      if (cat) filtered = filtered.filter((i) => i.categoryId === cat.id);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (i) => i.name.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q),
      );
    }
    return filtered;
  }, [selectedCategory, searchQuery]);

  const categories = USE_MOCK ? MOCK_CATEGORIES : realCategories;
  const rawItems = USE_MOCK ? mockItems : realItems;
  const totalPages = USE_MOCK ? 1 : realTotalPages;
  const loading = USE_MOCK ? false : realLoading;

  // Derive sorted items from raw items
  const items = useMemo(() => {
    const sorted = [...rawItems];
    if (sortBy === "price_asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [rawItems, sortBy]);

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  const handlePurchase = useCallback(
    async (vnum: number, characterId: number, quantity: number) => {
      setPurchaseMessage(null);
      try {
        const result = await doPurchase({ vnum, characterId, quantity });
        if (result.success) {
          setPurchaseMessage({ type: "success", text: t("purchaseSuccess") });
          setSelectedItem(null);
          refreshUser();
        } else {
          setPurchaseMessage({
            type: "error",
            text: result.error || t("purchaseError"),
          });
        }
      } catch {
        setPurchaseMessage({ type: "error", text: t("purchaseError") });
      }
    },
    [t, refreshUser, doPurchase],
  );

  if (!user) return <ProtectedRouteFallback />;

  return (
    <div
      className="flex-1 pt-[80px] sm:pt-[100px] pb-12 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgRectangle})` }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Title */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-white font-bold text-[28px] sm:text-[36px] lg:text-[42px]">
            {t("title")}
          </h1>
          <p className="text-[#a4b4cb] text-[14px] sm:text-[16px] mt-2">
            {t("subtitle")}
          </p>
        </div>

        {/* Main container */}
        <div className="bg-[#060e24]/90 border border-[rgba(156,199,255,0.3)] rounded-[12px] p-4 sm:p-6 lg:p-8">
          {/* Category tabs */}
          <ShopCategoryTabs
            categories={categories}
            activeSlug={selectedCategory}
            onSelect={handleCategoryChange}
          />

          {/* Search + Filters row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-5 mb-6">
            <ShopSearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={t("searchPlaceholder")}
              className="flex-1"
            />
            <ShopFilters
              sortBy={sortBy}
              onSortChange={setSortBy}
              t={t}
            />
          </div>

          {/* Purchase success/error message */}
          {purchaseMessage && (
            <div
              className={`mb-4 px-4 py-2 rounded-lg text-[14px] text-center ${
                purchaseMessage.type === "success"
                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              {purchaseMessage.text}
            </div>
          )}

          {/* Items grid */}
          <ShopItemGrid
            items={items}
            onItemClick={setSelectedItem}
            loading={loading}
            emptyMessage={t("noItems")}
          />

          {/* Pagination */}
          <ShopPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>

        {/* Item dialog */}
        <ShopItemDialog
          item={selectedItem}
          open={selectedItem !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
          characters={USE_MOCK && characters.length === 0 ? MOCK_CHARACTERS : characters}
          onPurchase={handlePurchase}
          t={t}
          purchaseLoading={purchaseLoading}
        />
      </div>
    </div>
  );
}
