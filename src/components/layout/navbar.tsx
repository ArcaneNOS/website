"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, Users } from "lucide-react";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import { LanguageSelector } from "@/components/layout/language-selector";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import {
  imgLogo,
  imgDiscordLogo,
  imgVector,
  imgEllipse3,
  imgVector1,
  imgFrame,
  imgAccountDropdownBg,
  imgAccountPolygon,
  imgIconSettings,
  imgIconSignup,
  imgIconSupport,
  imgIconCoins,
  imgIconDownloadArrow,
} from "@/lib/assets";
import { useAuth } from "@/features/auth/auth-provider";
import { buildLoginHref } from "@/features/auth/auth-redirect";
import { ARCANE_INSTALLER_DOWNLOAD_URL, ARCANE_INSTALLER_FILE_NAME } from "@/lib/downloads";
import { DISCORD_INVITE_URL, SUPPORT_URL } from "@/lib/social-links";

const navLinkKeys = [
  { key: "home" as const, href: "/", protected: false },
  { key: "shop" as const, href: "/shop", protected: true },
  { key: "wheel" as const, href: "/wheel", protected: true },
  { key: "dailyRewards" as const, href: "/daily-rewards", protected: true },
  { key: "buyCoins" as const, href: "/buy-coins", protected: true },
  { key: "wiki" as const, href: "/wiki", protected: false },
];

function getProtectedHref(href: string, isAuthenticated: boolean) {
  return isAuthenticated ? href : buildLoginHref(href);
}

function AccountButtonInner({ label }: { label: string }) {
  return (
    <div className="relative w-[136px] h-[33px] overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
      <div className="absolute inset-0 flex items-center justify-center">
        <Image src={imgVector} alt="" width={132} height={30} unoptimized className="w-full h-full" />
      </div>
      <span className="absolute inset-y-0 left-[29px] right-[29px] flex min-w-0 items-center justify-center font-extrabold text-[16px] leading-none text-[color:var(--arcane-nav-text)]">
        <span className="block min-w-0 max-w-full truncate">
          {label}
        </span>
      </span>
      <div className="absolute bottom-[23%] left-[12%]">
        <Image src={imgEllipse3} alt="" width={11} height={8} unoptimized />
      </div>
      <div className="absolute top-[33%] left-[11%]">
        <Image src={imgVector1} alt="" width={11} height={11} unoptimized />
      </div>
      <div className="absolute top-[31%] right-[11%]">
        <Image src={imgFrame} alt="" width={15} height={15} unoptimized />
      </div>
    </div>
  );
}

function NavbarCoinBalance({
  coins,
  size = "default",
}: {
  coins: number;
  size?: "compact" | "default";
}) {
  const isCompact = size === "compact";
  const iconSize = isCompact ? 14 : 16;

  return (
    <span
      className={`inline-flex items-center rounded-full bg-[#071a3f] text-[#ffda45] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_3px_10px_rgba(7,26,63,0.16)] ${
        isCompact ? "gap-[4px] px-2 py-[2px]" : "gap-[5px] px-2.5 py-[3px]"
      }`}
    >
      <Image
        src={imgIconCoins}
        alt=""
        width={iconSize}
        height={iconSize}
        unoptimized
        className={`${isCompact ? "h-[14px] w-[14px]" : "h-[16px] w-[16px]"} shrink-0`}
      />
      <span className={`${isCompact ? "text-[12px]" : "text-[14px]"} font-bold leading-none tabular-nums`}>
        {coins}
      </span>
    </span>
  );
}

function AccountMenuItems({
  t,
  gap = "gap-[18px]",
  onNavigate,
}: {
  t: (key: string) => string;
  gap?: string;
  onNavigate?: () => void;
}) {
  const { user, logout } = useAuth();
  const accountSettingsHref = getProtectedHref("/account-settings", Boolean(user));
  const buyCoinsHref = getProtectedHref("/buy-coins", Boolean(user));
  const invoicesHref = getProtectedHref("/invoices", Boolean(user));
  const referralsHref = getProtectedHref("/referrals", Boolean(user));

  if (user) {
    // Logged-in state
    return (
      <>
        <div className="flex min-w-0 items-center gap-3 mb-5">
          <div className="flex min-w-0 flex-col">
            <span className="max-w-[250px] truncate font-bold text-[14px] text-white">{user.accountName}</span>
            <Link
              href={buyCoinsHref}
              onClick={onNavigate}
              className="flex w-fit items-center gap-1 transition-opacity hover:opacity-80"
              aria-label={t("buyCoinsMenu")}
            >
              <NavbarCoinBalance coins={user.coins} size="compact" />
            </Link>
          </div>
        </div>

        <div className={`flex flex-col ${gap} mb-5`}>
          <Link href={accountSettingsHref} onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image src={imgIconSettings} alt="" width={20} height={22} unoptimized className="shrink-0" />
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("accountSettings")}
            </span>
          </Link>
          <Link href={referralsHref} onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Users className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("referrals")}
            </span>
          </Link>
          <Link href={invoicesHref} onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("invoices")}
            </span>
          </Link>
          <a href={SUPPORT_URL} target="_blank" rel="noreferrer" onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image src={imgIconSupport} alt="" width={20} height={20} unoptimized className="shrink-0" />
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("support")}
            </span>
          </a>
        </div>

        <div className="h-px bg-[rgba(255,255,255,0.2)] mb-5" />

        <div className={`flex flex-col ${gap}`}>
          <Link href={buyCoinsHref} onClick={onNavigate} className="flex items-center gap-[17px] hover:opacity-80 transition-opacity">
            <Image src={imgIconCoins} alt="" width={20} height={20} unoptimized className="shrink-0" />
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("buyCoinsMenu")}
            </span>
          </Link>
          <a
            href={ARCANE_INSTALLER_DOWNLOAD_URL}
            download={ARCANE_INSTALLER_FILE_NAME}
            onClick={onNavigate}
            className="flex items-center gap-[17px] text-left hover:opacity-80 transition-opacity"
          >
            <Image src={imgIconDownloadArrow} alt="" width={14} height={18} unoptimized className="shrink-0 ml-[3px]" />
            <span className="font-semibold text-[14px] text-white whitespace-nowrap">
              {t("download")}
            </span>
          </a>
        </div>

        <div className="h-px bg-[rgba(255,255,255,0.2)] my-5" />

        <button
          onClick={() => {
            onNavigate?.();
            logout();
          }}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <Image src={imgIconSignup} alt="" width={20} height={18} unoptimized className="shrink-0" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("logOut")}
          </span>
        </button>
      </>
    );
  }

  // Logged-out state
  return (
    <>
      <div className="flex justify-center mb-5">
        <Link
          href="/login"
          onClick={onNavigate}
          className="flex items-center justify-center w-[157px] h-[29px] bg-[#f0fdfe] border-2 border-[#37467f] rounded-xl hover:opacity-90 transition-opacity"
        >
          <span className="font-bold text-[14px] text-[#4a5b94]">
            {t("logIn")}
          </span>
        </Link>
      </div>

      <div className={`flex flex-col ${gap} mb-5`}>
        <Link href={accountSettingsHref} onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image src={imgIconSettings} alt="" width={20} height={22} unoptimized className="shrink-0" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("accountSettings")}
          </span>
        </Link>
        <Link href="/register" onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image src={imgIconSignup} alt="" width={20} height={18} unoptimized className="shrink-0" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("signUp")}
          </span>
        </Link>
        <a href={SUPPORT_URL} target="_blank" rel="noreferrer" onClick={onNavigate} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image src={imgIconSupport} alt="" width={20} height={20} unoptimized className="shrink-0" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("support")}
          </span>
        </a>
      </div>

      <div className="h-px bg-[rgba(255,255,255,0.2)] mb-5" />

      <div className={`flex flex-col ${gap}`}>
        <Link href={buyCoinsHref} onClick={onNavigate} className="flex items-center gap-[17px] hover:opacity-80 transition-opacity">
          <Image src={imgIconCoins} alt="" width={20} height={20} unoptimized className="shrink-0" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("buyCoinsMenu")}
          </span>
        </Link>
        <a
          href={ARCANE_INSTALLER_DOWNLOAD_URL}
          download={ARCANE_INSTALLER_FILE_NAME}
          onClick={onNavigate}
          className="flex items-center gap-[17px] text-left hover:opacity-80 transition-opacity"
        >
          <Image src={imgIconDownloadArrow} alt="" width={14} height={18} unoptimized className="shrink-0 ml-[3px]" />
          <span className="font-semibold text-[14px] text-white whitespace-nowrap">
            {t("download")}
          </span>
        </a>
      </div>
    </>
  );
}

function AccountDropdownContent({ t }: { t: (key: string) => string }) {
  return (
    <div className="relative w-[320px] overflow-hidden rounded-lg border border-[rgba(107,188,243,0.28)] bg-[linear-gradient(180deg,rgba(9,24,58,0.98)_0%,rgba(5,15,37,0.98)_100%)] shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={imgAccountDropdownBg}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div className="absolute -top-[10px] left-1/2 -translate-x-1/2 z-10">
        <Image src={imgAccountPolygon} alt="" width={13} height={11} unoptimized />
      </div>

      <div className="relative flex flex-col py-5 px-5">
        <AccountMenuItems t={t} />
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};
const getTrue = () => true;
const getFalse = () => false;

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, getTrue, getFalse);

  const accountLabel = user ? user.accountName : t("account");
  const isLandingPage = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const nextScrolled = window.scrollY > 10;
      setScrolled((current) => (current === nextScrolled ? current : nextScrolled));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAuthenticated = Boolean(user);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        isLandingPage && !scrolled
          ? "backdrop-blur-[2px] bg-[rgba(220,226,238,0.56)] border-[rgba(71,88,135,0.08)] shadow-none"
          : scrolled
          ? "backdrop-blur-none bg-[color:var(--arcane-nav-bg-scrolled)] border-[color:var(--arcane-nav-border)] shadow-[0_8px_24px_var(--arcane-nav-shadow)]"
          : "backdrop-blur-none bg-[color:var(--arcane-nav-bg)] border-[color:var(--arcane-nav-border)] shadow-[0_2px_10px_rgba(14,28,68,0.03)]"
      }`}
    >
      <div className="mx-auto flex h-[56px] xl:h-[75px] max-w-[1533px] items-center justify-between px-4 xl:px-6 2xl:px-8">
        <div className="flex items-center gap-8 2xl:gap-14">
          <Link href="/" className="shrink-0 hover:opacity-85 transition-opacity" aria-label="Go to home">
            <Image
              src={imgLogo}
              alt="Arcane"
              width={135}
              height={35}
              unoptimized
              className="shrink-0"
            />
          </Link>
          <div className="hidden xl:flex items-center gap-8 2xl:gap-14">
            {navLinkKeys.map((link) => (
              <Link
                key={link.key}
                href={link.protected ? getProtectedHref(link.href, isAuthenticated) : link.href}
                className="inline-flex items-center justify-center font-semibold text-[15px] 2xl:text-[16px] text-[color:var(--arcane-nav-text)] whitespace-nowrap hover:opacity-80 transition-opacity"
              >
                {t(link.key)}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-5 2xl:gap-9">
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Discord"
            className="inline-flex h-auto items-center justify-center p-0 transition-opacity hover:opacity-80"
          >
            <Image src={imgDiscordLogo} alt="" width={19} height={15} unoptimized />
          </a>

          <div className="w-px h-[19px] self-center bg-[rgba(255,255,255,0.82)]" />

          <LanguageSelector />

          {user && (
            <Link
              href="/buy-coins"
              className="flex items-center gap-1 transition-opacity hover:opacity-80"
              aria-label={t("buyCoinsMenu")}
            >
              <NavbarCoinBalance coins={user.coins} />
            </Link>
          )}

          {mounted ? (
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="outline-none">
                <AccountButtonInner label={accountLabel} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                sideOffset={12}
                className="p-0 border-none bg-transparent shadow-none rounded-none w-auto"
              >
                <AccountDropdownContent t={t} />
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <AccountButtonInner label={accountLabel} />
          )}

          <ArcaneLinkButton
            href={ARCANE_INSTALLER_DOWNLOAD_URL}
            download={ARCANE_INSTALLER_FILE_NAME}
            prefetch={false}
            variant="primary"
            size="default"
          >
            {t("download")}
          </ArcaneLinkButton>
        </div>

        <div className="xl:hidden">
          {mounted ? <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              className="p-2 text-[color:var(--arcane-nav-text)] hover:opacity-80 transition-opacity"
              aria-label="Open menu"
            >
              <Menu size={28} />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] max-w-[calc(100vw-16px)] overflow-y-auto overscroll-contain bg-[#0a1a3a] border-l-[#1a2d5a] p-0"
            >
              <SheetHeader className="px-6 pt-6 pb-2">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Navigation menu</SheetDescription>
                <Link href="/" onClick={closeMobileMenu} className="w-fit hover:opacity-85 transition-opacity" aria-label="Go to home">
                  <Image
                    src={imgLogo}
                    alt="Arcane"
                    width={120}
                    height={31}
                    unoptimized
                  />
                </Link>
              </SheetHeader>

              <div className="flex flex-col px-6 mt-4">
                {navLinkKeys.map((link) => (
                  <Link
                    key={link.key}
                    href={link.protected ? getProtectedHref(link.href, isAuthenticated) : link.href}
                    onClick={closeMobileMenu}
                    className="font-semibold text-[16px] text-white py-3 border-b border-[rgba(255,255,255,0.1)] hover:text-[#6bbcf3] transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-6 px-6 mt-6">
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMobileMenu}
                  aria-label="Discord"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Image src={imgDiscordLogo} alt="" width={19} height={15} unoptimized />
                </a>
              </div>

              <div className="px-6 mt-4">
                <LanguageSelector />
              </div>

              <div className="mx-6 my-5 h-px bg-[rgba(255,255,255,0.15)]" />

              <div className="px-6 flex flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <AccountMenuItems t={t} gap="gap-4" onNavigate={closeMobileMenu} />
              </div>
            </SheetContent>
          </Sheet> : (
            <button
              className="p-2 text-[color:var(--arcane-nav-text)] hover:opacity-80 transition-opacity"
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
