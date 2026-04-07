import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getServerUser } from "@/lib/server-auth";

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
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
