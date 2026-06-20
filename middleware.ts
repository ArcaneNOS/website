import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/auth";
import { buildLoginHref } from "@/lib/auth-redirect";

export function middleware(request: NextRequest) {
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
    "/accessories",
    "/accessories/:path*",
    "/act4-rework",
    "/act4-rework/:path*",
    "/akamur-coupons",
    "/akamur-coupons/:path*",
    "/buy-coins",
    "/community-quests",
    "/community-quests/:path*",
    "/gold-eater",
    "/gold-eater/:path*",
    "/invoices",
    "/jewels",
    "/jewels/:path*",
    "/level-boxes",
    "/level-boxes/:path*",
    "/passives",
    "/passives/:path*",
    "/quests",
    "/quests/:path*",
    "/raid-boxes",
    "/raid-boxes/:path*",
    "/seal-mechanics",
    "/seal-mechanics/:path*",
    "/shop",
    "/shop/cancel",
    "/shop/success",
    "/wheel",
    "/wiki",
    "/wiki/:path*",
  ],
};
