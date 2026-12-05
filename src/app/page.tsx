import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/");

import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/features/home/components/hero-section";
import { ServerSection } from "@/features/home/components/server-section";
import { NewsSection } from "@/features/home/components/news-section";
import { RankingSection } from "@/features/home/components/ranking-section";
import { Footer } from "@/components/layout/footer";
import { imgRectangle } from "@/lib/assets";

export default async function Home() {
  return (
    <main className="bg-[#001030] min-h-screen relative overflow-hidden">
      <Navbar />
      <HeroSection />

      <div
        className="relative bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <ServerSection />
        <NewsSection />
      </div>

      <RankingSection />
      <Footer />
    </main>
  );
}
