import Image from "next/image";
import { BookOpen, Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import { imgHeader, imgMainLogo } from "@/lib/assets";
import { ARCANE_INSTALLER_DOWNLOAD_URL, ARCANE_INSTALLER_FILE_NAME } from "@/lib/downloads";

export async function HeroSection() {
  const t = await getTranslations("hero");

  return (
    <section className="relative h-[calc(100svh-24px)] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#001030]">
      <Image
        src={imgHeader}
        alt="Arcane's sky harbor and airship"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[62%_center] lg:object-center"
      />

      <div className="absolute inset-0 bg-[#001030]/50" />

      <div className="relative mx-auto flex h-full max-w-[1533px] items-center px-5 pt-[56px] sm:px-8 xl:pt-[75px]">
        <div data-hero-copy className="w-full max-w-[640px] text-left">
          <div className="relative h-[104px] w-[270px] sm:h-[116px] sm:w-[305px]">
            <Image
              src={imgMainLogo}
              alt="Arcane"
              fill
              unoptimized
              className="object-contain object-left"
            />
          </div>

          <h1
            className="mt-4 text-[34px] font-extrabold leading-[1.08] text-white sm:text-[44px] lg:text-[52px]"
            style={{ textShadow: "0 3px 18px rgba(0, 8, 30, 0.72)" }}
          >
            A fresh NosTale server.
          </h1>

          <p
            className="mt-4 max-w-[560px] text-[15px] font-semibold leading-[1.65] text-white sm:text-[17px]"
            style={{ textShadow: "0 2px 12px rgba(0, 8, 30, 0.82)" }}
          >
            Faster progression, active raids and PvP, and a fair shop.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ArcaneLinkButton
              href={ARCANE_INSTALLER_DOWNLOAD_URL}
              download={ARCANE_INSTALLER_FILE_NAME}
              prefetch={false}
              variant="primary"
              size="lg"
              className="w-[240px] h-[58px] lg:w-[278px] lg:h-[68px]"
            >
              <span className="flex items-center justify-center gap-2">
                <Download className="size-5" />
                {t("pcDownload")}
              </span>
            </ArcaneLinkButton>

            <ArcaneLinkButton
              href="/wiki"
              variant="accent"
              size="lg"
              className="w-[240px] h-[58px] lg:w-[278px] lg:h-[68px]"
            >
              <span className="flex items-center justify-center gap-2">
                <BookOpen className="size-5" />
                Server guide
              </span>
            </ArcaneLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
