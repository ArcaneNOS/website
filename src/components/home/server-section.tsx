import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionTitle } from "@/components/shared/section-title";
import { ServerClock } from "@/components/home/server-clock";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  imgServerStatutMain,
  imgClockIcon,
  imgCheckIcon,
  imgErrorIcon,
} from "@/lib/assets";
import { getServerStatus } from "@/services/status.service";
import type { Server } from "@/types/api";

function ServerList({
  servers,
  onlineLabel,
  offlineLabel,
  compact = false,
}: {
  servers: Server[];
  onlineLabel: string;
  offlineLabel: string;
  compact?: boolean;
}) {
  const iconSize = compact ? 18 : 20;
  const textSize = compact ? "text-[13px]" : "text-[14px]";
  const borderColor = compact ? "border-[rgba(255,255,255,0.15)]" : "border-[rgba(255,255,255,0.3)]";
  const badgePx = compact ? "px-2" : "px-[18px]";

  return (
    <div className="w-full flex flex-col">
      {servers.map((server) => (
        <div
          key={server.name}
          className={`flex items-center justify-between h-[48px] px-3 border-b ${borderColor}`}
        >
          <p className={`font-semibold ${textSize} text-white ${compact ? "" : "whitespace-nowrap"}`}>
            {server.name}
          </p>
          <Badge variant="outline" className={`border-none bg-transparent h-auto ${badgePx} gap-2 rounded-none`}>
            <Image src={server.status === "online" ? imgCheckIcon : imgErrorIcon} alt="" width={iconSize} height={iconSize} unoptimized />
            <span className={`font-semibold ${textSize} text-white ${compact ? "" : "whitespace-nowrap"}`}>
              {server.status === "online" ? onlineLabel : offlineLabel}
            </span>
          </Badge>
        </div>
      ))}
    </div>
  );
}

const fallbackServers: Server[] = [
  { name: "Login Server", status: "online" },
  { name: "Channel 1", status: "online" },
  { name: "Channel 2", status: "online" },
  { name: "Glacernon", status: "offline" },
];

export async function ServerSection() {
  const t = await getTranslations("server");

  let servers: Server[];
  try {
    const data = await getServerStatus();
    servers = data.servers;
  } catch {
    servers = fallbackServers;
  }

  return (
    <section className="relative py-20">
      {/* Title */}
      <div className="mb-12">
        <SectionTitle title={t("title")} />
      </div>

      {/* Desktop: original layout with background image */}
      <Card
        className="relative hidden lg:block mx-auto w-[1283px] h-[459px] overflow-hidden rounded-lg bg-transparent bg-[length:100%_100%] bg-no-repeat border-none ring-0 shadow-none p-0 gap-0"
        style={{ backgroundImage: `url(${imgServerStatutMain})` }}
      >
        <CardContent className="absolute inset-0 flex items-center justify-center gap-[102px] p-0">
          {/* Left: Clock */}
          <div className="w-[482px] h-[332px] overflow-hidden relative">
            <div className="absolute left-[134px] top-0">
              <Image src={imgClockIcon} alt="" width={64} height={64} unoptimized />
            </div>
            <p
              className="absolute left-[74px] top-[86px] font-semibold text-[32px] text-white whitespace-nowrap"
            >
              {t("serverTime")}
            </p>
            <div className="absolute left-[34px] top-[140px]">
              <ServerClock />
            </div>
            <div className="absolute bottom-0 left-[50px]">
              <ArcaneButton variant="accent" size="login">
                {t("login")}
              </ArcaneButton>
            </div>
          </div>

          {/* Right: Server Status */}
          <div className="flex flex-col items-center justify-center gap-6 w-[480px] py-[26px]">
            <p
              className="font-semibold text-[32px] text-white whitespace-nowrap"
            >
              {t("serverStatus")}
            </p>
            <ServerList servers={servers} onlineLabel={t("online")} offlineLabel={t("offline")} />
          </div>
        </CardContent>
      </Card>

      {/* Mobile: clean stacked layout */}
      <div className="lg:hidden flex flex-col gap-6 mx-4 sm:mx-8">
        {/* Server Time card */}
        <div className="bg-[#0b1530] rounded-xl p-6 flex flex-col items-center gap-4 border border-[rgba(255,255,255,0.08)]">
          <Image src={imgClockIcon} alt="" width={48} height={48} unoptimized />
          <p className="font-semibold text-[20px] sm:text-[24px] text-white">
            {t("serverTime")}
          </p>
          <ServerClock />
          <ArcaneButton variant="accent" size="login">
            {t("login")}
          </ArcaneButton>
        </div>

        {/* Server Status card */}
        <div className="bg-[#0b1530] rounded-xl p-6 border border-[rgba(255,255,255,0.08)]">
          <p className="font-semibold text-[20px] sm:text-[24px] text-white text-center mb-4">
            {t("serverStatus")}
          </p>
          <ServerList servers={servers} onlineLabel={t("online")} offlineLabel={t("offline")} compact />
        </div>
      </div>
    </section>
  );
}
