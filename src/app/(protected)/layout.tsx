import { redirect } from "next/navigation";
import { AccountShell } from "@/components/layout/account-shell";
import { getServerUser } from "@/features/auth/server-auth";
import { NO_INDEX_METADATA } from "@/lib/seo";

export const metadata = NO_INDEX_METADATA;

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getServerUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <AccountShell>
      {children}
    </AccountShell>
  );
}
