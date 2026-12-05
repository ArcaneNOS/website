import { AccountShell } from "@/components/layout/account-shell";
import { GuestGuard } from "@/features/auth/components/guest-guard";
import { NO_INDEX_METADATA } from "@/lib/seo";

export const metadata = NO_INDEX_METADATA;

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccountShell>
      <GuestGuard>{children}</GuestGuard>
    </AccountShell>
  );
}
