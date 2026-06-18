"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ServerClock } from "@/components/home/server-clock";
import { useAuth } from "@/components/providers/auth-provider";
import { SectionTitle } from "@/components/shared/section-title";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useServerStatus } from "@/hooks/use-server-status";
import {
  imgCheckIcon,
  imgClockIcon,
  imgErrorIcon,
  imgServerStatutMain,
} from "@/lib/assets";
import type { Server } from "@/types/api";

const offlineFallbackServers: Server[] = [
  { name: "Login Server", status: "offline" },
  { name: "Channel 1", status: "offline" },
  { name: "Channel 2", status: "offline" },
  { name: "Act 4", status: "offline" },
];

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
  const borderColor = compact
    ? "border-[rgba(255,255,255,0.15)]"
    : "border-[rgba(255,255,255,0.3)]";
  const badgePx = compact ? "px-2" : "px-[18px]";

  return (
    <div className="w-full flex flex-col">
      {servers.map((server) => (
        <div
          key={server.name}
          className={`flex items-center justify-between h-[48px] px-3 border-b ${borderColor}`}
        >
          <p
            className={`font-semibold ${textSize} text-white ${compact ? "" : "whitespace-nowrap"}`}
          >
            {server.name}
          </p>
          <Badge
            variant="outline"
            className={`border-none bg-transparent h-auto ${badgePx} gap-2 rounded-none`}
          >
            <Image
              src={server.status === "online" ? imgCheckIcon : imgErrorIcon}
              alt=""
              width={iconSize}
              height={iconSize}
              unoptimized
            />
            <span
              className={`font-semibold ${textSize} text-white ${compact ? "" : "whitespace-nowrap"}`}
            >
              {server.status === "online" ? onlineLabel : offlineLabel}
            </span>
          </Badge>
        </div>
      ))}
    </div>
  );
}

function ServerListSkeleton({ compact = false }: { compact?: boolean }) {
  const borderColor = compact
    ? "border-[rgba(255,255,255,0.15)]"
    : "border-[rgba(255,255,255,0.3)]";
  const rows = compact ? 3 : 4;

  return (
    <div className="w-full flex flex-col" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className={`flex items-center justify-between h-[48px] px-3 border-b ${borderColor}`}
        >
          <div className="h-4 w-24 rounded-full bg-white/12 animate-pulse" />
          <div className="h-4 w-20 rounded-full bg-white/12 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

function ServerStatusPanel({
  servers,
  onlineLabel,
  offlineLabel,
  compact = false,
  isLoading = false,
}: {
  servers: Server[];
  onlineLabel: string;
  offlineLabel: string;
  compact?: boolean;
  isLoading?: boolean;
}) {
  if (servers.length > 0) {
    return (
      <ServerList
        servers={servers}
        onlineLabel={onlineLabel}
        offlineLabel={offlineLabel}
        compact={compact}
      />
    );
  }

  if (isLoading) {
    return <ServerListSkeleton compact={compact} />;
  }

  return (
    <ServerList
      servers={offlineFallbackServers}
      onlineLabel={onlineLabel}
      offlineLabel={offlineLabel}
      compact={compact}
    />
  );
}

export function ServerSection() {
  const t = useTranslations("server");
  const { user } = useAuth();
  const { servers, isLoading } = useServerStatus();
  const isPending = isLoading && servers.length === 0;

  return (
    <section className="relative py-20">
      <div className="mb-12">
        <SectionTitle title={t("title")} />
      </div>

      <Card
        className="relative hidden lg:block mx-auto w-[1283px] h-[459px] overflow-hidden rounded-lg bg-transparent bg-[length:100%_100%] bg-no-repeat border-none ring-0 shadow-none p-0 gap-0"
        style={{ backgroundImage: `url(${imgServerStatutMain})` }}
      >
        <CardContent className="absolute inset-0 flex items-center justify-center gap-[102px] p-0">
          <div className="w-[482px] h-[332px] overflow-hidden relative">
            <div className="absolute left-[134px] top-0">
              <Image
                src={imgClockIcon}
                alt=""
                width={64}
                height={64}
                unoptimized
              />
            </div>
            <p className="absolute left-[74px] top-[86px] font-semibold text-[32px] text-white whitespace-nowrap">
              {t("serverTime")}
            </p>
            <div className="absolute left-[34px] top-[140px]">
              <ServerClock />
            </div>
            {!user && (
              <div className="absolute bottom-0 left-[50px]">
                <ArcaneLinkButton
                  href="/login"
                  variant="accent"
                  size="login"
                >
                  {t("login")}
                </ArcaneLinkButton>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center gap-6 w-[480px] py-[26px]">
            <p className="font-semibold text-[32px] text-white whitespace-nowrap">
              {t("serverStatus")}
            </p>
            <div className="w-full" aria-busy={isPending}>
              <ServerStatusPanel
                servers={servers}
                onlineLabel={t("online")}
                offlineLabel={t("offline")}
                isLoading={isPending}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="lg:hidden flex flex-col gap-6 mx-4 sm:mx-8">
        <div className="bg-[#0b1530] rounded-xl p-6 flex flex-col items-center gap-4 border border-[rgba(255,255,255,0.08)]">
          <Image
            src={imgClockIcon}
            alt=""
            width={48}
            height={48}
            unoptimized
          />
          <p className="font-semibold text-[20px] sm:text-[24px] text-white">
            {t("serverTime")}
          </p>
          <ServerClock />
          {!user && (
            <ArcaneLinkButton
              href="/login"
              variant="accent"
              size="login"
            >
              {t("login")}
            </ArcaneLinkButton>
          )}
        </div>

        <div className="bg-[#0b1530] rounded-xl p-6 border border-[rgba(255,255,255,0.08)]">
          <p className="font-semibold text-[20px] sm:text-[24px] text-white text-center mb-4">
            {t("serverStatus")}
          </p>
          <div aria-busy={isPending}>
            <ServerStatusPanel
              servers={servers}
              onlineLabel={t("online")}
              offlineLabel={t("offline")}
              compact
              isLoading={isPending}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
