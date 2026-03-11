import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
