import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function AccountShell({ children }: { children: ReactNode }) {
  return (
    <main className="bg-[#001030] min-h-screen flex flex-col">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
