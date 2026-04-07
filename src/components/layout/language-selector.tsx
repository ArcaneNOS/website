"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { imgWebIcon, imgLanguageCard, imgLanguagePolygon } from "@/lib/assets";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { setLocale } from "@/i18n/actions";

export function LanguageSelector() {
  const router = useRouter();
  const currentLocale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(locale: Locale) {
    if (locale === currentLocale || isPending) {
      setOpen(false);
      return;
    }

    setOpen(false);
    startTransition(() => {
      void (async () => {
        await setLocale(locale);
        router.refresh();
      })();
    });
  }

  return (
    <div ref={ref} className="relative">
      {/* Trigger: Globe icon */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center justify-center cursor-pointer -scale-y-100 hover:opacity-80 transition-opacity disabled:cursor-wait disabled:opacity-60"
        aria-label="Change language"
        disabled={isPending}
      >
        <Image src={imgWebIcon} alt="" width={16} height={16} unoptimized />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 lg:left-1/2 lg:-translate-x-1/2 mt-[6px] z-50">
          {/* Arrow polygon */}
          <div className="flex justify-center lg:justify-center">
            <Image
              src={imgLanguagePolygon}
              alt=""
              width={13}
              height={11}
              unoptimized
            />
          </div>

          {/* Card */}
          <div className="relative w-[172px] -mt-[4px]">
            <div
              className="absolute inset-0 rounded-lg pointer-events-none bg-[length:100%_100%] bg-no-repeat"
              style={{ backgroundImage: `url(${imgLanguageCard})` }}
            />
            <div className="relative flex flex-col gap-[12px] px-[16px] py-[27px]">
              {locales.map((locale) => (
                <button
                  key={locale}
                  onClick={() => handleSelect(locale)}
                  disabled={isPending}
                  className={`text-left font-semibold text-[14px] text-white hover:opacity-70 transition-opacity cursor-pointer ${
                    locale === currentLocale ? "opacity-100" : "opacity-80"
                  }`}
                >
                  {localeNames[locale]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
