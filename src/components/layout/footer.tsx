import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Camera, Video } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  imgFooterSection,
  imgDiscordIcon,
  imgIcon2,
} from "@/lib/assets";
import {
  DISCORD_INVITE_CODE,
  DISCORD_INVITE_URL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
} from "@/lib/social-links";

const socialLinks = [
  { name: "YouTube", href: YOUTUBE_URL, icon: Video },
  { name: "Instagram", href: INSTAGRAM_URL, icon: Camera },
];

function getPartners(t: (key: string) => string) {
  return [
    {
      name: t("joinDiscord"),
      sub: DISCORD_INVITE_CODE,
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
      href: "https://www.elitepvpers.com/forum/nostale-pserver-advertising/5363984-arcane-international-server-opening-21-06-20h-cest.html",
    },
  ];
}

export async function Footer() {
  const t = await getTranslations("footer");
  const partners = getPartners(t);

  return (
    <footer className="relative overflow-hidden border-t border-[rgba(129,149,196,0.18)] bg-[#001030] shadow-[0_-4px_14px_rgba(0,0,0,0.14)]">
      <div className="relative pt-2 pb-12 px-4 sm:px-8 md:px-16 lg:px-[100px] xl:px-[200px] 2xl:px-[315px]">
        <Image
          src={imgFooterSection}
          alt=""
          fill
          unoptimized
          className="object-cover object-bottom -z-10"
        />

        <div className="mx-auto grid max-w-[520px] grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-[70px] items-center justify-items-center">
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
                  className="font-normal text-[13px] text-[rgba(255,255,255,0.65)] break-all"
                          >
                  {partner.sub}
                </p>
              </div>
            </a>
          ))}
        </div>

        <Separator className="bg-[rgba(255,255,255,0.3)]" />

        <div className="flex flex-col items-center justify-center gap-4 py-4 sm:flex-row sm:justify-between lg:h-[78px] lg:py-0">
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

          <nav aria-label="Social media" className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 items-center justify-center gap-2 rounded-md border border-white/20 px-3 text-[13px] font-semibold text-white/75 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
}
