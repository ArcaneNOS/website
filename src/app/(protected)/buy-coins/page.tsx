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

        {/* Package Grid */}
        <PackageGrid
          packages={packages}
          selectedId={selectedPackageId}
          onSelect={setSelectedPackageId}
          columns={packages.length > 4 ? 5 : 4}
        />

        {/* Error display */}
        {error && (
          <div className="mt-6 mx-auto w-fit text-red-400 text-[14px] bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        {/* Terms & Checkout */}
        <div className="mt-10 flex flex-col items-center gap-8">
          <TermsSection agreed={termsAgreed} onChange={setTermsAgreed} />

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
