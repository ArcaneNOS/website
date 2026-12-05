import Link from "next/link";
import { NO_INDEX_METADATA } from "@/lib/seo";

export const metadata = NO_INDEX_METADATA;
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { buildLoginHref } from "@/features/auth/auth-redirect";
import { imgRectangle } from "@/lib/assets";
import { getServerUser } from "@/features/auth/server-auth";

export default async function ShopCancelPage() {
  const user = await getServerUser();
  if (!user) {
    redirect(buildLoginHref("/shop/cancel"));
  }

  const t = await getTranslations("paymentResult");

  return (
    <main className="flex min-h-screen flex-col bg-[#001030]">
      <Navbar />
      <section
        className="flex flex-1 items-center justify-center bg-cover bg-center bg-no-repeat px-4 pb-16 pt-[104px] sm:px-6 xl:pt-[124px]"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <div className="w-full max-w-[560px] rounded-[8px] border border-[#2f7bd5]/70 bg-[#07183a]/90 px-5 py-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.24)] sm:px-8">
          <p className="mx-auto max-w-[440px] text-[16px] font-semibold leading-[24px] text-white">
            {t("cancelBody")}
          </p>
          {/* The abandoned cart is still in localStorage; buy-coins restores it on load. */}
          <Link
            href="/buy-coins"
            className="mt-6 inline-flex items-center justify-center rounded-[8px] bg-[#2f7bd5] px-8 py-3 text-[15px] font-semibold text-white transition hover:bg-[#3f8be5]"
          >
            {t("cancelTryAgain")}
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
