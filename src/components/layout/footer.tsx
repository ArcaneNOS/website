import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Separator } from "@/components/ui/separator";
import {
  imgFooterSection,
  imgDiscordIcon,
  imgIcon2,
  imgRectangle1,
  imgRectangle2,
  imgRectangle3,
} from "@/lib/assets";
import { DISCORD_INVITE_URL } from "@/lib/social-links";

function getPartners(t: (key: string) => string) {
  return [
    {
      name: t("joinDiscord"),
      sub: "#54775",
      icon: imgDiscordIcon,
      iconW: 36,
      iconH: 36,
      href: DISCORD_INVITE_URL,
    },
    {
      name: "ELITEPVPERS",
      sub: t("clickLink"),
      icon: imgIcon2,
      iconW: 41,
      iconH: 36,
      href: "https://www.elitepvpers.com/",
    },
    {
      name: "ELITEPVPERS",
      sub: t("clickLink"),
      icon: imgRectangle1,
      iconW: 34,
      iconH: 34,
      href: "https://www.elitepvpers.com/",
    },
    {
      name: "CHEAT-GAM3",
      sub: t("clickLink"),
      icon: imgRectangle2,
      iconW: 35,
      iconH: 27,
      href: "https://www.cheat-gam3.com/",
    },
    {
      name: "RAGE ZONE",
      sub: t("clickLink"),
      icon: imgRectangle3,
      iconW: 37,
      iconH: 38,
      href: "https://forum.ragezone.com/",
    },
  ];
}

export async function Footer() {
  const t = await getTranslations("footer");
  const partners = getPartners(t);

  return (
    <footer className="relative overflow-hidden border-t border-[rgba(129,149,196,0.18)] bg-[#001030] shadow-[0_-4px_14px_rgba(0,0,0,0.14)]">
      <div className="relative pt-2 pb-12 px-4 sm:px-8 md:px-16 lg:px-[100px] xl:px-[200px] 2xl:px-[315px]">
        {/* Background */}
        <Image
          src={imgFooterSection}
          alt=""
          fill
          unoptimized
          className="object-cover object-bottom -z-10"
        />

        {/* Partner Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-[70px] items-center justify-items-center">
          {partners.map((partner) => (
            <a
              key={`${partner.name}-${partner.icon}`}
              href={partner.href}
              target={partner.href.startsWith("http") ? "_blank" : undefined}
              rel={partner.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center gap-3 lg:gap-4 w-full lg:w-[205px] h-auto lg:h-[95px] py-3 lg:py-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src={partner.icon}
                alt=""
                width={partner.iconW}
                height={partner.iconH}
                unoptimized
                className="shrink-0"
              />
              <div className="flex flex-col gap-1 min-w-0">
                <p
                  className="font-semibold text-[14px] text-white whitespace-normal lg:whitespace-nowrap"
                          >
                  {partner.name}
                </p>
                <p
                  className="font-normal text-[13px] text-[rgba(255,255,255,0.65)]"
                          >
                  {partner.sub}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Separator */}
        <Separator className="bg-[rgba(255,255,255,0.3)]" />

        {/* Copyright */}
        <div className="flex items-center justify-center lg:justify-between h-auto py-4 lg:h-[78px] lg:py-0">
          <p
            className="font-normal text-[14px] text-center text-white whitespace-nowrap"
              >
            <span className="text-[rgba(255,255,255,0.65)]">
              @{new Date().getFullYear()}
            </span>
            {" Arcane "}
            <span className="text-[rgba(255,255,255,0.65)]">
              {t("rights")}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
