import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/features/auth/auth";
import { buildLoginHref } from "@/features/auth/auth-redirect";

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
    "/account-settings/:path*",
    "/buy-coins/:path*",
    "/invoices/:path*",
    "/referrals/:path*",
    "/shop/:path*",
    "/wheel/:path*",
  ],
};
