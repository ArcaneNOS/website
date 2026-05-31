import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { imgRectangle } from "@/lib/assets";

export interface LegalSection {
  title: string;
  body: string[];
}

interface LegalPageProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalPage({
  title,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#001030] text-white">
      <Navbar />

      <section
        className="relative bg-cover bg-top bg-no-repeat px-4 pb-12 pt-[88px] sm:px-8 xl:pt-[111px] lg:px-16"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <div className="mx-auto max-w-4xl rounded-[8px] border border-[#4a80c7] bg-[#06142e]/90 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.28)] sm:p-8 lg:p-10">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9cc7ff]">
            Last updated: {lastUpdated}
          </p>
          <h1 className="mt-3 text-[34px] font-bold leading-tight text-white sm:text-[42px]">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#c8d8ef]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-7">
            {sections.map((section, index) => (
              <section key={section.title} className="border-t border-[#284a7a] pt-6">
                <h2 className="text-[20px] font-bold text-white">
                  {index + 1}. {section.title}
                </h2>
                <div className="mt-3 flex flex-col gap-3 text-[14px] leading-7 text-[#d7e5f7]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
