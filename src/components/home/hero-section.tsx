import Image from "next/image";
import Link from "next/link";
import { BookOpen, CircleCheck, Download } from "lucide-react";
import { imgHeader, imgMainLogo } from "@/lib/assets";
import { ARCANE_INSTALLER_DOWNLOAD_URL, ARCANE_INSTALLER_FILE_NAME } from "@/lib/downloads";

const heroBenefits = ["Faster progression", "Fair shop", "Active competition"];

export async function HeroSection() {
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

      <div className="absolute inset-0 bg-[#001030]/65" />

      <div className="relative mx-auto flex h-full max-w-[1533px] items-center px-5 pt-[56px] sm:px-8 xl:pt-[75px]">
        <div
          data-hero-copy
          className="w-full max-w-[680px] text-left lg:border-l-2 lg:border-[#6bbcf3] lg:pl-8"
        >
          <div className="relative h-[92px] w-[242px] sm:h-[106px] sm:w-[280px]">
            <Image
              src={imgMainLogo}
              alt="Arcane"
              fill
              unoptimized
              className="object-contain object-left"
            />
          </div>

          <p className="mt-2 text-[13px] font-extrabold uppercase text-[#7dd3fc] sm:text-[14px]">
            Fresh-start international server
          </p>

          <h1
            className="mt-3 max-w-[620px] text-[34px] font-extrabold leading-[1.08] text-white sm:text-[44px] lg:text-[54px]"
            style={{ textShadow: "0 3px 18px rgba(0, 8, 30, 0.52)" }}
          >
            A faster, fairer NosTale server.
          </h1>

          <p className="mt-4 max-w-[560px] text-[15px] font-semibold leading-[1.65] text-[#d7e7fb] sm:text-[17px]">
            Build specialist cards, push raids, and climb live rankings on progression that respects your time.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={ARCANE_INSTALLER_DOWNLOAD_URL}
              download={ARCANE_INSTALLER_FILE_NAME}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md bg-[#fecc08] px-6 text-[15px] font-extrabold text-[#17213d] shadow-[0_12px_30px_rgba(254,204,8,0.2)] transition-colors hover:bg-[#ffe05a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Download className="size-5" />
              Download for Windows
            </a>

            <Link
              href="/wiki"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md border border-[rgba(183,215,255,0.48)] bg-[rgba(5,24,57,0.72)] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[rgba(20,54,101,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <BookOpen className="size-5" />
              Explore the server
            </Link>
          </div>

          <ul className="mt-6 flex max-w-[620px] flex-wrap gap-x-5 gap-y-2 border-t border-[rgba(183,215,255,0.22)] pt-5 text-[13px] font-bold text-[#d7e7fb] sm:text-[14px]">
            {heroBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CircleCheck className="size-4 text-[#7dd3fc]" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
