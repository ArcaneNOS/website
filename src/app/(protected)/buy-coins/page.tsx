"use client";

import { useState, useCallback, useMemo } from "react";
import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { PackageGrid } from "@/components/buy-coins/package-grid";
import { TermsSection } from "@/components/buy-coins/terms-section";
import { CheckoutButton } from "@/components/buy-coins/checkout-button";
import { usePackages, useCheckout } from "@/hooks/use-buy-coins";
import { imgRectangle } from "@/lib/assets";
import type { CheckoutItem, CheckoutProvider, CoinPackage } from "@/types/api";

const MAX_PACKAGE_QUANTITY = 99;
const compactNumberFormatter = new Intl.NumberFormat("fr-FR");

interface CartEntry {
  pkg: CoinPackage;
  quantity: number;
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

function getBaseCoins(pkg: CoinPackage) {
  return pkg.baseCoins ?? pkg.priceCents;
}

function getBonusCoins(pkg: CoinPackage) {
  return pkg.bonusCoins ?? Math.max(0, pkg.coins - getBaseCoins(pkg));
}

function CartSummary({ entries }: { entries: CartEntry[] }) {
  const t = useTranslations("buyCoins");

  if (entries.length === 0) {
    return null;
  }

  const totals = entries.reduce(
    (acc, entry) => {
      acc.quantity += entry.quantity;
      acc.baseCoins += getBaseCoins(entry.pkg) * entry.quantity;
      acc.bonusCoins += getBonusCoins(entry.pkg) * entry.quantity;
      acc.coins += entry.pkg.coins * entry.quantity;
      acc.priceCents += entry.pkg.priceCents * entry.quantity;
      return acc;
    },
    { quantity: 0, baseCoins: 0, bonusCoins: 0, coins: 0, priceCents: 0 },
  );

  return (
    <section className="mt-[34px] w-full max-w-[980px] rounded-[10px] border border-[#2f7bd5]/70 bg-[#07183a]/80 px-4 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:px-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold leading-tight text-white">
            {t("cartTitle")}
          </h2>
          <p className="mt-[3px] text-[12px] font-semibold text-[#a4b4cb]">
            {t("cartItemCount", { count: totals.quantity })}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:max-w-[560px] lg:justify-center">
          {entries.map(({ pkg, quantity }) => {
            const baseCoins = getBaseCoins(pkg);

            return (
              <span
                key={pkg.id}
                className="rounded-full border border-[#2f7bd5]/55 bg-[#0b2454]/80 px-3 py-[7px] text-[12px] font-semibold leading-none text-white"
              >
                {t("cartLine", {
                  quantity,
                  amount: formatNumber(baseCoins),
                })}
              </span>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#2f7bd5]/35 pt-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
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
    </section>
  );
}

export default function BuyCoinsPage() {
  const t = useTranslations("buyCoins");
  const { user } = useAuthGuard();

  const { packages, isLoading, error: loadError } = usePackages();
  const { trigger: doCheckout, isMutating: checkoutLoading } = useCheckout();

  const [cart, setCart] = useState<Record<number, number>>({});
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingProvider, setPendingProvider] = useState<CheckoutProvider | null>(null);

  const cartEntries = useMemo<CartEntry[]>(
    () =>
      packages.flatMap((pkg) => {
        const quantity = cart[pkg.id] ?? 0;
        return quantity > 0 ? [{ pkg, quantity }] : [];
      }),
    [packages, cart],
  );

  const checkoutItems = useMemo<CheckoutItem[]>(
    () =>
      cartEntries.map(({ pkg, quantity }) => ({
        packageId: pkg.id,
        quantity,
      })),
    [cartEntries],
  );

  const handleSelectPackage = useCallback((id: number) => {
    setError(null);
    setCart((current) => {
      if (current[id]) {
        const next = { ...current };
        delete next[id];
        return next;
      }

      return { ...current, [id]: 1 };
    });
  }, []);

  const handleIncrementPackage = useCallback((id: number) => {
    setError(null);
    setCart((current) => ({
      ...current,
      [id]: Math.min((current[id] ?? 0) + 1, MAX_PACKAGE_QUANTITY),
    }));
  }, []);

  const handleDecrementPackage = useCallback((id: number) => {
    setError(null);
    setCart((current) => {
      const quantity = current[id] ?? 0;
      if (quantity <= 1) {
        const next = { ...current };
        delete next[id];
        return next;
      }

      return { ...current, [id]: quantity - 1 };
    });
  }, []);

  const handleCheckout = useCallback(async (provider: CheckoutProvider) => {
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
  }, [checkoutItems, termsAgreed, t, doCheckout]);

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
      <div className="mx-auto flex max-w-[1340px] flex-col items-center">
        <div className="mb-[48px] text-center">
          <h1 className="text-[32px] font-semibold leading-tight text-white sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="mt-[8px] text-[14px] font-semibold leading-[22px] text-white sm:text-[16px]">
            {t("subtitle")}
          </p>
        </div>

        <section className="w-full">
          <PackageGrid
            packages={packages}
            quantities={cart}
            onSelect={handleSelectPackage}
            onIncrement={handleIncrementPackage}
            onDecrement={handleDecrementPackage}
          />
        </section>

        <CartSummary entries={cartEntries} />

        {error && (
          <div className="mx-auto mt-6 w-fit rounded-[4px] border border-red-500/30 bg-red-500/10 px-4 py-2 text-[14px] text-red-300">
            {error}
          </div>
        )}

        <div className="mt-[48px] flex w-full flex-col items-start">
          <TermsSection agreed={termsAgreed} onChange={setTermsAgreed} />
        </div>

        <div className="mt-[64px] flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <CheckoutButton
            disabled={checkoutItems.length === 0 || !termsAgreed || checkoutLoading}
            loading={checkoutLoading && pendingProvider === "stripe"}
            label={t("payWithStripe")}
            onClick={() => handleCheckout("stripe")}
          />
          <CheckoutButton
            disabled={checkoutItems.length === 0 || !termsAgreed || checkoutLoading}
            loading={checkoutLoading && pendingProvider === "paypal"}
            label={t("payWithPaypal")}
            onClick={() => handleCheckout("paypal")}
          />
        </div>
      </div>
    </div>
  );
}
