import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/auth";
import { buildLoginHref } from "@/lib/auth-redirect";

const protectedRoutePrefixes = [
  "/account-settings",
  "/buy-coins",
  "/invoices",
  "/referrals",
  "/shop",
  "/wheel",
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
    "/buy-coins",
    "/buy-coins/:path*",
    "/invoices",
    "/invoices/:path*",
    "/referrals",
    "/referrals/:path*",
    "/shop",
    "/shop/:path*",
    "/shop/cancel",
    "/shop/success",
    "/wheel",
    "/wheel/:path*",
  ],
};
