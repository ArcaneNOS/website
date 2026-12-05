import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { DailyRewardsPageContent } from "@/features/daily-rewards/components/daily-rewards-page-content";
import { NO_INDEX_METADATA } from "@/lib/seo";

export const metadata = NO_INDEX_METADATA;

export default function DailyRewardsPage() {
  return (
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      <DailyRewardsPageContent />
      <Footer />
    </main>
  );
}
