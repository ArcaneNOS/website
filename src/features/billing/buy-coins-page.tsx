"use client";

import { useState, useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { CheckoutRail, type CartEntry } from "./components/checkout-rail";
import { isPopularPackage, MAX_PACKAGE_QUANTITY } from "./packages";
import { PackageGrid } from "@/features/billing/components/package-grid";
import { usePackages, useCheckout } from "@/features/billing/use-buy-coins";
import { imgRectangle } from "@/lib/assets";
import { parseStoredCart, readCartSnapshot, saveStoredCart, subscribeToCart } from "@/features/billing/cart-storage";
import { trackShopEvent } from "@/features/shop/shop-api";
import type { CheckoutItem, CheckoutProvider } from "@/features/billing/types";

export default function BuyCoinsPage() {
  const t = useTranslations("buyCoins");
  const { user } = useAuthGuard();

  const { packages, isLoading, error: loadError } = usePackages();
  const { trigger: doCheckout, isMutating: checkoutLoading } = useCheckout();

  const [cart, setCart] = useState<Record<number, number> | null>(null);
  const snapshot = useSyncExternalStore(subscribeToCart, readCartSnapshot, () => null);
  const restoredCart = useMemo(() => parseStoredCart(snapshot, MAX_PACKAGE_QUANTITY), [snapshot]);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingProvider, setPendingProvider] = useState<CheckoutProvider | null>(null);

  useEffect(() => {
    if (cart !== null) saveStoredCart(cart);
  }, [cart]);

  const defaultPackage = useMemo(
    () => packages.find(isPopularPackage) ?? packages[0],
    [packages],
  );

  const effectiveCart = useMemo(
    () => cart ?? restoredCart ?? (defaultPackage ? { [defaultPackage.id]: 1 } : {}),
    [cart, restoredCart, defaultPackage],
  );

  const cartEntries = useMemo<CartEntry[]>(
    () =>
      packages.flatMap((pkg) => {
        const quantity = effectiveCart[pkg.id] ?? 0;
        return quantity > 0 ? [{ pkg, quantity }] : [];
      }),
    [packages, effectiveCart],
  );

  const checkoutItems = useMemo<CheckoutItem[]>(
    () =>
      cartEntries.map(({ pkg, quantity }) => ({
        packageId: pkg.id,
        quantity,
      })),
    [cartEntries],
  );
  const checkoutTotalPriceCents = useMemo(
    () =>
      cartEntries.reduce(
        (total, entry) => total + entry.pkg.priceCents * entry.quantity,
        0,
      ),
    [cartEntries],
  );

  const updateQuantity = (id: number, change: (quantity: number) => number) => {
    setError(null);
    setCart((current) => {
      const next = { ...(current ?? effectiveCart) };
      const quantity = Math.min(MAX_PACKAGE_QUANTITY, change(next[id] ?? 0));
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  };

  const handleSelectPackage = (id: number) => updateQuantity(id, (quantity) => quantity ? 0 : 1);
  const handleIncrementPackage = (id: number) => updateQuantity(id, (quantity) => quantity + 1);
  const handleDecrementPackage = (id: number) => updateQuantity(id, (quantity) => quantity - 1);
  const handleRemovePackage = (id: number) => updateQuantity(id, () => 0);

  const handleClearCart = useCallback(() => {
    setError(null);
    setCart({});
  }, []);

  const handleTermsChange = useCallback((agreed: boolean) => {
    setTermsAgreed(agreed);
    if (agreed) {
      setError(null);
    }
  }, []);

  const handleCheckout = useCallback(async (provider: CheckoutProvider) => {
    void trackShopEvent({
      eventType: "buy_coins_clicked",
      metadata: {
        provider,
        packageCount: checkoutItems.length,
        totalPriceCents: checkoutTotalPriceCents,
        termsAgreed,
      },
    });

    if (checkoutItems.length === 0) {
      setError(t("selectPackage"));
      return;
    }
    if (!termsAgreed) {
      setError(t("agreeToTerms"));
      return;
    }

    setError(null);
    setPendingProvider(provider);

    try {
      const result = await doCheckout({ items: checkoutItems, provider });
      if (!result.success) {
        setError(result.error || t("checkoutError"));
        return;
      }
      if (result.url) {
        window.location.href = result.url;
      }
    } catch {
      setError(t("checkoutError"));
    } finally {
      setPendingProvider(null);
    }
  }, [checkoutItems, checkoutTotalPriceCents, termsAgreed, t, doCheckout]);

  const termsError = error === t("agreeToTerms");

  if (!user) return <ProtectedRouteFallback />;

  if (loadError) {
    return (
      <div className="flex-1 flex items-center justify-center pt-[100px]">
        <p className="text-red-400 text-[14px]">{t("loadError")}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center pt-[100px]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div
      className="flex-1 bg-cover bg-center bg-no-repeat px-4 pb-[56px] pt-[88px] sm:px-6 xl:pt-[112px]"
      style={{ backgroundImage: `url(${imgRectangle})` }}
    >
      <div className="mx-auto flex max-w-[1500px] flex-col items-center">
        <div className="mb-[42px] text-center">
          <h1 className="text-[32px] font-semibold leading-tight text-white sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="mt-[8px] text-[14px] font-semibold leading-[22px] text-white sm:text-[16px]">
            {t("subtitle")}
          </p>
        </div>

        <section className="grid w-full max-w-[1500px] gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
          <div className="min-w-0">
            <PackageGrid
              packages={packages}
              quantities={effectiveCart}
              onSelect={handleSelectPackage}
              onIncrement={handleIncrementPackage}
              onDecrement={handleDecrementPackage}
            />
          </div>

          <CheckoutRail
            entries={cartEntries}
            onIncrement={handleIncrementPackage}
            onDecrement={handleDecrementPackage}
            onRemove={handleRemovePackage}
            onClear={handleClearCart}
            termsAgreed={termsAgreed}
            onTermsChange={handleTermsChange}
            termsError={termsError}
            error={error}
            checkoutLoading={checkoutLoading}
            pendingProvider={pendingProvider}
            onCheckout={() => handleCheckout("stripe")}
          />
        </section>
      </div>
    </div>
  );
}
