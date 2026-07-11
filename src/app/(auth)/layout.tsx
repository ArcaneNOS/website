import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GuestGuard } from "@/components/auth/guest-guard";
import { NO_INDEX_METADATA } from "@/lib/seo";

export const metadata = NO_INDEX_METADATA;

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      <GuestGuard>{children}</GuestGuard>
      <Footer />
    </main>
  );
}
