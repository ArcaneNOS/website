import { imgSignBg } from "@/lib/assets";

interface AuthCardProps {
  children: React.ReactNode;
}

export function AuthCard({ children }: AuthCardProps) {
  return (
    <div
      className="relative flex-1 flex flex-col bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgSignBg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#001030]/60 pointer-events-none" />

      {/* Centered card */}
      <div className="relative flex-1 flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-[639px]">
          {/* Blue border card */}
          <div className="rounded-2xl border-2 border-[#37467f] bg-gradient-to-b from-[#1a2654] to-[#0e1a3d] p-[2px] shadow-[0_0_60px_rgba(107,188,243,0.15)]">
            {/* White inner card */}
            <div className="rounded-2xl bg-[#f0f4fa] p-6 sm:p-10">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
