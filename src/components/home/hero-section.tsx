import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import { imgHeader, imgMainLogo } from "@/lib/assets";
import { ARCANE_INSTALLER_DOWNLOAD_URL, ARCANE_INSTALLER_FILE_NAME } from "@/lib/downloads";

export async function HeroSection() {
  const t = await getTranslations("hero");

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgHeader})` }}
    >
      <link rel="preload" as="image" href={imgHeader} fetchPriority="high" />

      <div className="absolute left-1/2 top-[30%] sm:top-[35%] lg:top-[38%] -translate-x-1/2 w-[85vw] sm:w-[70vw] md:w-[60vw] lg:w-[651px] aspect-[651/284]">
        <Image
          src={imgMainLogo}
          alt="Arcane"
          fill
          unoptimized
          className="object-contain"
        />
      </div>

      <div className="absolute left-1/2 bottom-[8%] sm:bottom-[10%] lg:bottom-[12%] -translate-x-1/2">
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
