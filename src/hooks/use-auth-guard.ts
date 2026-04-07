"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { buildLoginHref } from "@/lib/auth-redirect";

/**
 * Auth guard hook — redirects to /login if user is not authenticated.
 * Returns the authenticated user or null while redirecting.
 */
export function useAuthGuard() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();
  const nextPath = queryString ? `${pathname}?${queryString}` : pathname;

  useLayoutEffect(() => {
    if (!user) {
      router.replace(buildLoginHref(nextPath));
    }
  }, [nextPath, router, user]);

  return { user };
}
