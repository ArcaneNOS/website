"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { PackageGrid } from "@/components/buy-coins/package-grid";
import { TermsSection } from "@/components/buy-coins/terms-section";
import { CheckoutButton } from "@/components/buy-coins/checkout-button";
import { usePackages, useCheckout } from "@/hooks/use-buy-coins";
import { imgRectangle } from "@/lib/assets";

export default function BuyCoinsPage() {
  const t = useTranslations("buyCoins");
  const { user } = useAuthGuard();

  const { packages, isLoading, error: loadError } = usePackages();
  const { trigger: doCheckout, isMutating: checkoutLoading } = useCheckout();

  const [selectedPackageId, setSelectedPackageId] = useState<number | null>(null);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = useCallback(async () => {
    if (!selectedPackageId) {
      setError(t("selectPackage"));
      return;
    }
    if (!termsAgreed) {
      setError(t("agreeToTerms"));
      return;
    }

    setError(null);

    try {
      const result = await doCheckout({ packageId: selectedPackageId });
      if (!result.success) {
        setError(result.error || t("checkoutError"));
        return;
      }
      if (result.url) {
        window.location.href = result.url;
      }
    } catch {
      setError(t("checkoutError"));
    }
  }, [selectedPackageId, termsAgreed, t, doCheckout]);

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
            selectedId={selectedPackageId}
            onSelect={(id) => setSelectedPackageId((current) => (current === id ? null : id))}
          />
        </section>

        {error && (
          <div className="mx-auto mt-6 w-fit rounded-[4px] border border-red-500/30 bg-red-500/10 px-4 py-2 text-[14px] text-red-300">
            {error}
          </div>
        )}

        <div className="mt-[48px] flex w-full flex-col items-start">
          <TermsSection agreed={termsAgreed} onChange={setTermsAgreed} />
        </div>

        <div className="mt-[64px] flex w-full justify-center">
          <CheckoutButton
            disabled={!selectedPackageId || !termsAgreed}
            loading={checkoutLoading}
            onClick={handleCheckout}
          />
        </div>
      </div>
    </div>
  );
}
