import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/");

import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/home/hero-section";
import { ServerSection } from "@/components/home/server-section";
import { NewsSection } from "@/components/home/news-section";
import { RankingSection } from "@/components/home/ranking-section";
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
