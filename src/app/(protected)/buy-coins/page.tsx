"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { PackageGrid } from "@/components/buy-coins/package-grid";
import { TermsSection } from "@/components/buy-coins/terms-section";
import { CheckoutButton } from "@/components/buy-coins/checkout-button";
import { usePackages, useCheckout } from "@/hooks/use-buy-coins";
import { imgRectangle } from "@/lib/assets";
import { loadStoredCart, saveStoredCart } from "@/lib/cart-storage";
import { trackShopEvent } from "@/services/shop.service";
import type { CheckoutItem, CheckoutProvider, CoinPackage } from "@/types/api";

const MAX_PACKAGE_QUANTITY = 99;
const compactNumberFormatter = new Intl.NumberFormat("fr-FR");

interface CartEntry {
  pkg: CoinPackage;
  quantity: number;
}

interface CheckoutRailProps {
  entries: CartEntry[];
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
  termsAgreed: boolean;
  onTermsChange: (agreed: boolean) => void;
  termsError: boolean;
  error: string | null;
  checkoutLoading: boolean;
  pendingProvider: CheckoutProvider | null;
  onCheckout: () => void;
}

function formatEuroPrice(priceCents: number) {
  const euros = priceCents / 100;
  return `${new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(euros)}€`;
}

function formatNumber(value: number) {
  return compactNumberFormatter.format(value);
}

function CheckoutRail({
  entries,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  termsAgreed,
  onTermsChange,
  termsError,
  error,
  checkoutLoading,
  pendingProvider,
  onCheckout,
}: CheckoutRailProps) {
  const t = useTranslations("buyCoins");
  const hasEntries = entries.length > 0;

  const totals = entries.reduce(
    (acc, entry) => {
      acc.quantity += entry.quantity;
      acc.coins += entry.pkg.coins * entry.quantity;
      acc.priceCents += entry.pkg.priceCents * entry.quantity;
      return acc;
    },
    { quantity: 0, coins: 0, priceCents: 0 },
  );

  return (
    <aside className="w-full rounded-[10px] border border-[#2f7bd5]/70 bg-[#07183a]/88 px-4 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-sm xl:sticky xl:top-[108px]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold leading-tight text-white">
            {t("cartTitle")}
          </h2>
          <p className="mt-[3px] text-[12px] font-semibold text-[#a4b4cb]">
            {hasEntries ? t("cartItemCount", { count: totals.quantity }) : t("cartEmpty")}
          </p>
        </div>

        {hasEntries && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex h-[34px] w-fit cursor-pointer items-center justify-center gap-2 rounded-[7px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 px-3 text-[12px] font-bold text-[#9cc7ff] transition-colors hover:bg-[#12336b] active:bg-[#17427f]"
          >
            <Trash2 className="h-[14px] w-[14px]" />
            {t("cartClear")}
          </button>
        )}
      </div>

      {hasEntries && (
        <div className="mt-4 divide-y divide-[#2f7bd5]/30 border-y border-[#2f7bd5]/35">
          {entries.map(({ pkg, quantity }) => {
            const lineCoins = pkg.coins * quantity;
            const linePriceCents = pkg.priceCents * quantity;

            return (
              <div key={pkg.id} className="grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center xl:grid-cols-1">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold leading-tight text-white">
                    {t("cartLine", {
                      quantity,
                      amount: formatNumber(pkg.coins),
                    })}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-[#a4b4cb]">
                    {formatNumber(lineCoins)} {t("cartCoinsLabel").toLowerCase()} · {formatEuroPrice(linePriceCents)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 sm:justify-end xl:justify-between">
                  <div className="grid h-[34px] grid-cols-[34px_42px_34px] overflow-hidden rounded-[7px] border border-[#6bbcf3]/70 bg-[#06183a]/90 text-white">
                    <button
                      type="button"
                      aria-label={t("decreaseQuantity")}
                      onClick={() => onDecrement(pkg.id)}
                      className="flex h-full w-[34px] cursor-pointer items-center justify-center text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
                    >
                      <Minus className="h-[15px] w-[15px]" />
                    </button>
                    <span className="flex h-full w-[42px] items-center justify-center border-x border-[#6bbcf3]/35 text-[13px] font-bold">
                      x{quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={t("increaseQuantity")}
                      onClick={() => onIncrement(pkg.id)}
                      className="flex h-full w-[34px] cursor-pointer items-center justify-center text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
                    >
                      <Plus className="h-[15px] w-[15px]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={t("cartRemovePackage", {
                      amount: formatNumber(pkg.coins),
                    })}
                    onClick={() => onRemove(pkg.id)}
                    className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[7px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 text-[#9cc7ff] transition-colors hover:bg-[#12336b] active:bg-[#17427f]"
                  >
                    <Trash2 className="h-[15px] w-[15px]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-4 border-t border-[#2f7bd5]/35 pt-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase text-[#7fa7db]">
              {t("cartCoinsLabel")}
            </p>
            <p className="mt-[3px] text-[16px] font-bold leading-tight text-white">
              {formatNumber(totals.coins)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-[#7fa7db]">
              {t("cartPriceLabel")}
            </p>
            <p className="mt-[3px] text-[16px] font-bold leading-tight text-[#9cc7ff]">
              {formatEuroPrice(totals.priceCents)}
            </p>
          </div>
        </div>
      </div>

      {error && !termsError && (
        <div className="mt-4 rounded-[7px] border border-red-500/35 bg-red-500/10 px-3 py-2 text-[13px] font-semibold leading-snug text-red-200">
          {error}
        </div>
      )}

      <div className="mt-5">
        <TermsSection
          agreed={termsAgreed}
          onChange={onTermsChange}
          invalid={termsError}
          errorMessage={termsError ? (error ?? undefined) : undefined}
          className="max-w-none"
        />
      </div>

      <div className="mt-5 flex justify-center">
        <CheckoutButton
          disabled={checkoutLoading}
          loading={checkoutLoading && pendingProvider === "stripe"}
          label={t("payWithStripe")}
          onClick={onCheckout}
        />
      </div>
    </aside>
  );
}

export default function BuyCoinsPage() {
  const t = useTranslations("buyCoins");
  const { user } = useAuthGuard();

  const { packages, isLoading, error: loadError } = usePackages();
  const { trigger: doCheckout, isMutating: checkoutLoading } = useCheckout();

  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartInteracted, setCartInteracted] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingProvider, setPendingProvider] = useState<CheckoutProvider | null>(null);

  // Restore the selection after a round-trip to the payment provider: a player coming
  // back from the checkout cancel screen keeps their cart instead of starting over.
  useEffect(() => {
    const restored = loadStoredCart(MAX_PACKAGE_QUANTITY);
    if (restored) {
      setCart(restored);
      setCartInteracted(true);
    }
  }, []);

  useEffect(() => {
    if (cartInteracted) {
      saveStoredCart(cart);
    }
  }, [cart, cartInteracted]);

  const defaultPackage = useMemo(
    () => packages.find((pkg) => pkg.priceCents === 2499) ?? packages[0],
    [packages],
  );

  const effectiveCart = useMemo(
    () => (cartInteracted || !defaultPackage ? cart : { [defaultPackage.id]: 1 }),
    [cart, cartInteracted, defaultPackage],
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

  const handleSelectPackage = useCallback((id: number) => {
    setError(null);
    setCartInteracted(true);
    setCart((current) => {
      const baseCart = cartInteracted ? current : effectiveCart;
      if (baseCart[id]) {
        const next = { ...baseCart };
        delete next[id];
        return next;
      }

      return { ...baseCart, [id]: 1 };
    });
  }, [cartInteracted, effectiveCart]);

  const handleIncrementPackage = useCallback((id: number) => {
    setError(null);
    setCartInteracted(true);
    setCart((current) => {
      const baseCart = cartInteracted ? current : effectiveCart;
      return {
        ...baseCart,
        [id]: Math.min((baseCart[id] ?? 0) + 1, MAX_PACKAGE_QUANTITY),
      };
    });
  }, [cartInteracted, effectiveCart]);

  const handleDecrementPackage = useCallback((id: number) => {
    setError(null);
    setCartInteracted(true);
    setCart((current) => {
      const baseCart = cartInteracted ? current : effectiveCart;
      const quantity = baseCart[id] ?? 0;
      if (quantity <= 1) {
        const next = { ...baseCart };
        delete next[id];
        return next;
      }

      return { ...baseCart, [id]: quantity - 1 };
    });
  }, [cartInteracted, effectiveCart]);

  const handleRemovePackage = useCallback((id: number) => {
    setError(null);
    setCartInteracted(true);
    setCart((current) => {
      const baseCart = cartInteracted ? current : effectiveCart;
      const next = { ...baseCart };
      delete next[id];
      return next;
    });
  }, [cartInteracted, effectiveCart]);

  const handleClearCart = useCallback(() => {
    setError(null);
    setCartInteracted(true);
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
