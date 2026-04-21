import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { DailyRewardsPageContent } from "@/components/daily-rewards/daily-rewards-page-content";

export default function DailyRewardsPage() {
  return (
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      <DailyRewardsPageContent />
      <Footer />
    </main>
  );
}
