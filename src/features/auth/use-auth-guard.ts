"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/features/auth/auth-provider";
import { buildLoginHref } from "@/features/auth/auth-redirect";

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
