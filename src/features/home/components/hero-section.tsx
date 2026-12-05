import Image from "next/image";
import { Download } from "lucide-react";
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

      <div className="absolute inset-0 bg-[#001030]/35" />

      <div className="relative flex h-full items-center justify-center px-5 pt-[56px] sm:px-8 xl:pt-[75px]">
        <div data-hero-copy className="flex w-full max-w-[760px] flex-col items-center text-center">
          <h1 className="relative h-[122px] w-[280px] sm:h-[148px] sm:w-[340px] lg:h-[175px] lg:w-[400px]">
            <span className="sr-only">Arcane NosTale private server</span>
            <Image
              src={imgMainLogo}
              alt="Arcane"
              fill
              unoptimized
              className="object-contain"
            />
          </h1>

          <p
            className="mt-4 text-[22px] font-extrabold text-white sm:text-[26px] lg:text-[30px]"
            style={{ textShadow: "0 3px 16px rgba(0, 8, 30, 0.9)" }}
          >
            Fresh NosTale server
          </p>

          <p
            className="mt-2 max-w-[560px] text-[14px] font-semibold leading-6 text-white sm:text-[16px]"
            style={{ textShadow: "0 2px 12px rgba(0, 8, 30, 0.9)" }}
          >
            Faster progression, active raids and PvP, and a fair shop.
          </p>

          <div className="mt-7">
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
          </div>
        </div>
      </div>
    </section>
  );
}
