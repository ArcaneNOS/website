import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import { imgHeader, imgMainLogo } from "@/lib/assets";
import { ARCANE_INSTALLER_DOWNLOAD_URL, ARCANE_INSTALLER_FILE_NAME } from "@/lib/downloads";

const heroPills = ["Fresh start", "Faster SP path", "Fair shop"];

export async function HeroSection() {
  const t = await getTranslations("hero");

  return (
    <section
      className="relative h-[92svh] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgHeader})` }}
    >
      <link rel="preload" as="image" href={imgHeader} fetchPriority="high" />

      <div className="absolute left-1/2 top-[18%] sm:top-[20%] lg:top-[22%] -translate-x-1/2 w-[78vw] sm:w-[58vw] md:w-[48vw] lg:w-[520px] aspect-[651/284]">
        <Image
          src={imgMainLogo}
          alt="Arcane"
          fill
          unoptimized
          className="object-contain"
        />
      </div>

      <div className="absolute left-1/2 top-[48%] w-[min(88vw,820px)] -translate-x-1/2 text-center">
        <h1
          className="mx-auto text-[24px] sm:text-[32px] lg:text-[42px] font-bold leading-[1.12] text-white"
          style={{ textShadow: "0 3px 18px rgba(0, 13, 39, 0.85)" }}
        >
          Fresh NosTale progression, without the old walls.
        </h1>
        <p
          className="mx-auto mt-3 max-w-[660px] text-[14px] sm:text-[16px] lg:text-[18px] font-semibold leading-[1.55] text-[#d9ecff]"
          style={{ textShadow: "0 2px 12px rgba(0, 13, 39, 0.9)" }}
        >
          Start faster, build your specialist cards with clear goals, join raids and arena ranks, and keep moving every day.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {heroPills.map((pill) => (
            <span
              key={pill}
              className="border border-[#9cc7ff]/40 bg-[#061636]/65 px-3 py-1 text-[12px] sm:text-[13px] font-bold uppercase text-[#d9ecff] shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute left-1/2 bottom-[6%] sm:bottom-[7%] lg:bottom-[8%] -translate-x-1/2">
        <ArcaneLinkButton
          href={ARCANE_INSTALLER_DOWNLOAD_URL}
          download={ARCANE_INSTALLER_FILE_NAME}
          prefetch={false}
          variant="primary"
          size="lg"
        >
          {t("pcDownload")}
        </ArcaneLinkButton>
      </div>
    </section>
  );
}
