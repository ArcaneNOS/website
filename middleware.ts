import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/auth";
import { buildLoginHref } from "@/lib/auth-redirect";

const protectedRoutePrefixes = [
  "/account-settings",
  "/accessories",
  "/act4-rework",
  "/akamur-coupons",
  "/arena",
  "/battle-pass",
  "/buy-coins",
  "/community-quests",
  "/gold-and-drops",
  "/gold-eater",
  "/instant-combat",
  "/invoices",
  "/jewels",
  "/land-of-death",
  "/level-boxes",
  "/passives",
  "/progression",
  "/quests",
  "/referrals",
  "/raid-boxes",
  "/raids",
  "/seal-mechanics",
  "/server-differences",
  "/shop",
  "/shops-and-crafting",
  "/specialists",
  "/starter-packs",
  "/wheel",
  "/wiki",
] as const;

function isProtectedPath(pathname: string): boolean {
  return protectedRoutePrefixes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (token) {
    return NextResponse.next();
  }

  const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  const loginUrl = new URL(buildLoginHref(nextPath), request.url);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/account-settings",
    "/account-settings/:path*",
    "/accessories",
    "/accessories/:path*",
    "/act4-rework",
    "/act4-rework/:path*",
    "/akamur-coupons",
    "/akamur-coupons/:path*",
    "/arena",
    "/arena/:path*",
    "/battle-pass",
    "/battle-pass/:path*",
    "/buy-coins",
    "/buy-coins/:path*",
    "/community-quests",
    "/community-quests/:path*",
    "/gold-and-drops",
    "/gold-and-drops/:path*",
    "/gold-eater",
    "/gold-eater/:path*",
    "/instant-combat",
    "/instant-combat/:path*",
    "/invoices",
    "/invoices/:path*",
    "/jewels",
    "/jewels/:path*",
    "/land-of-death",
    "/land-of-death/:path*",
    "/level-boxes",
    "/level-boxes/:path*",
    "/passives",
    "/passives/:path*",
    "/progression",
    "/progression/:path*",
    "/quests",
    "/quests/:path*",
    "/referrals",
    "/referrals/:path*",
    "/raid-boxes",
    "/raid-boxes/:path*",
    "/raids",
    "/raids/:path*",
    "/seal-mechanics",
    "/seal-mechanics/:path*",
    "/server-differences",
    "/server-differences/:path*",
    "/shop",
    "/shop/:path*",
    "/shop/cancel",
    "/shop/success",
    "/shops-and-crafting",
    "/shops-and-crafting/:path*",
    "/specialists",
    "/specialists/:path*",
    "/starter-packs",
    "/starter-packs/:path*",
    "/wheel",
    "/wheel/:path*",
    "/wiki",
    "/wiki/:path*",
  ],
};
