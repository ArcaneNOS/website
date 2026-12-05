"use client";

import { Check, Copy, Lock, Trophy, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import useSWR from "swr";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { fetchReferralOverview } from "@/features/referrals/referrals-api";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { imgSignBg } from "@/lib/assets";
import type { ReferralMissionProgress, ReferralOverviewResponse } from "@/features/referrals/types";

function formatDate(value?: string | null) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
}

function buildReferralPath(referralCode: string) {
  return `/register?ref=${encodeURIComponent(referralCode)}`;
}

function MissionRow({ mission }: { mission: ReferralMissionProgress }) {
  const t = useTranslations("referrals");
  const percent = mission.target > 0
    ? Math.min(100, Math.max(0, mission.progress / mission.target * 100))
    : 0;

  return (
    <div className="rounded-lg border border-[#c8d3e8] bg-white/55 px-3 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#e7edf8] text-[#26376d]">
              {mission.blocked ? <Lock className="h-3.5 w-3.5" /> : <Trophy className="h-3.5 w-3.5" />}
            </span>
            <p className="truncate text-[14px] font-bold text-[#06142e]">{mission.title}</p>
          </div>
          <div className="mt-2 space-y-1 text-[12px] font-semibold text-[#2e3a6b]/75">
            <p className="break-words">
              <span className="font-bold text-[#26376d]">{t("friendReward")}:</span> {mission.rewardLabel}
            </p>
            <p className="break-words">
              <span className="font-bold text-[#26376d]">{t("yourReward")}:</span> {mission.referrerRewardLabel}
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-bold ${
            mission.blocked
              ? "bg-[#ecd7dc] text-[#8f233d]"
              : mission.completed
                ? "bg-[#d9f0e1] text-[#18703c]"
                : "bg-[#e7edf8] text-[#37467f]"
          }`}
        >
          {mission.blocked ? t("blocked") : mission.completed ? t("complete") : t("active")}
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#d8e1f1]">
        <div
          className={`h-full rounded-full ${mission.blocked ? "bg-[#b76b7d]" : "bg-[#4f77d8]"}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 text-[12px] font-bold text-[#37467f]">
        <span>{mission.progressLabel}</span>
        <span>{mission.targetLabel}</span>
      </div>
    </div>
  );
}

function EmptyState() {
  const t = useTranslations("referrals");

  return (
    <div className="rounded-lg border border-[#c8d3e8] bg-white/70 px-5 py-8 text-center">
      <Users className="mx-auto h-8 w-8 text-[#37467f]" />
      <p className="mt-3 text-[18px] font-bold text-[#06142e]">{t("emptyTitle")}</p>
      <p className="mt-1 text-[14px] font-semibold text-[#2e3a6b]/70">{t("emptyBody")}</p>
    </div>
  );
}

export function ReferralsPageContent() {
  const t = useTranslations("referrals");
  const { user } = useAuthGuard();
  const [copied, setCopied] = useState(false);
  const { data, error, isLoading } = useSWR<ReferralOverviewResponse>(
    user ? "referrals-overview" : null,
    fetchReferralOverview,
  );

  const referralCode = data?.referralCode?.trim() || user?.referralCode?.trim() || "";
  const referralUrl = referralCode ? buildReferralPath(referralCode) : "";

  if (!user) return <ProtectedRouteFallback />;

  async function copyReferralUrl() {
    if (!referralUrl) {
      return;
    }

    const absoluteReferralUrl = typeof window === "undefined"
      ? referralUrl
      : `${window.location.origin}${referralUrl}`;

    await navigator.clipboard.writeText(absoluteReferralUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="relative flex-1 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgSignBg})` }}
    >
      <div className="absolute inset-0 bg-[#001030]/60 pointer-events-none" />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col px-4 pb-20 pt-[100px]">
        <div className="mb-7 flex flex-col gap-2">
          <h1 className="text-[32px] font-semibold text-white sm:text-[40px]">{t("title")}</h1>
          <p className="max-w-[720px] text-[14px] font-semibold text-white/85 sm:text-[16px]">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
          <aside className="flex flex-col gap-4">
            <section className="rounded-lg border border-[#d4def0] bg-[#f5f8ff]/95 p-4 shadow-[0_12px_30px_rgba(4,16,44,0.2)]">
              <p className="text-[13px] font-bold text-[#2e3a6b]/70">{t("yourCode")}</p>
              <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#c8d3e8] bg-white/65 px-3 py-3">
                <span className="min-w-0 truncate text-[18px] font-bold tracking-[0.08em] text-[#06142e]">
                  {referralCode || t("notSet")}
                </span>
                <button
                  type="button"
                  onClick={copyReferralUrl}
                  disabled={!referralUrl}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#c8d3e8] bg-[#e7edf8] text-[#26376d] transition-colors hover:bg-[#dbe6f7] disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label={t("copyLink")}
                  title={t("copyLink")}
                >
                  {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
              <div className="mt-3 min-h-5 text-[13px] font-semibold text-[#37467f]">
                {copied ? t("copied") : referralUrl}
              </div>
            </section>

            <section className="grid grid-cols-2 gap-3 rounded-lg border border-[#d4def0] bg-[#f5f8ff]/95 p-4 shadow-[0_12px_30px_rgba(4,16,44,0.2)]">
              <div>
                <p className="text-[12px] font-bold text-[#2e3a6b]/65">{t("totalReferred")}</p>
                <p className="text-[24px] font-bold text-[#06142e]">{data?.totalReferred ?? 0}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#2e3a6b]/65">{t("eligible")}</p>
                <p className="text-[24px] font-bold text-[#06142e]">{data?.eligibleReferred ?? 0}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#2e3a6b]/65">{t("missions")}</p>
                <p className="text-[24px] font-bold text-[#06142e]">
                  {data?.completedMissions ?? 0}/{data?.totalMissions ?? 0}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#2e3a6b]/65">{t("blockedAccounts")}</p>
                <p className="text-[24px] font-bold text-[#06142e]">{data?.blockedReferred ?? 0}</p>
              </div>
            </section>
          </aside>

          <main className="rounded-lg border border-[#d4def0] bg-[#f5f8ff]/95 p-4 shadow-[0_12px_30px_rgba(4,16,44,0.2)]">
            {isLoading ? (
              <div className="py-12 text-center text-[15px] font-bold text-[#37467f]">{t("loading")}</div>
            ) : error ? (
              <div className="py-12 text-center text-[15px] font-bold text-[#8f233d]">{t("loadError")}</div>
            ) : !data?.referrals?.length ? (
              <EmptyState />
            ) : (
              <div className="flex flex-col gap-4">
                {data.referrals.map((referral) => (
                  <section key={referral.accountId} className="rounded-lg border border-[#c8d3e8] bg-white/50 p-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="truncate text-[20px] font-bold text-[#06142e]">{referral.accountName}</h2>
                          {referral.rewardsBlocked && (
                            <span className="rounded-md bg-[#ecd7dc] px-2 py-1 text-[11px] font-bold text-[#8f233d]">
                              {t("blocked")}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[13px] font-semibold text-[#2e3a6b]/70">
                          {t("referredAt", { date: formatDate(referral.referredAtUtc) })}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        <div className="rounded-lg bg-[#e7edf8] px-3 py-2">
                          <p className="text-[11px] font-bold text-[#2e3a6b]/65">{t("bestLevel")}</p>
                          <p className="text-[15px] font-bold text-[#06142e]">Lv. {referral.bestLevel}</p>
                        </div>
                        <div className="rounded-lg bg-[#e7edf8] px-3 py-2">
                          <p className="text-[11px] font-bold text-[#2e3a6b]/65">{t("raids")}</p>
                          <p className="text-[15px] font-bold text-[#06142e]">{referral.totalRaidsWon}</p>
                        </div>
                        <div className="rounded-lg bg-[#e7edf8] px-3 py-2">
                          <p className="text-[11px] font-bold text-[#2e3a6b]/65">{t("kills")}</p>
                          <p className="text-[15px] font-bold text-[#06142e]">{referral.totalMonstersKilled.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg bg-[#e7edf8] px-3 py-2">
                          <p className="text-[11px] font-bold text-[#2e3a6b]/65">{t("done")}</p>
                          <p className="text-[15px] font-bold text-[#06142e]">
                            {referral.completedMissions}/{referral.totalMissions}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-2">
                      {referral.missions.map((mission) => (
                        <MissionRow key={mission.id} mission={mission} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
