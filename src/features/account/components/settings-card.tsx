interface SettingsCardProps {
  title: string;
  children: React.ReactNode;
}

export function SettingsCard({ title, children }: SettingsCardProps) {
  return (
    <div className="rounded-2xl border-2 border-[#37467f] bg-gradient-to-b from-[#1a2654] to-[#0e1a3d] p-[2px] shadow-[0_0_60px_rgba(107,188,243,0.15)]">
      <div className="rounded-2xl bg-[#f0f4fa] p-6 sm:p-8">
        <h2 className="text-[22px] font-semibold text-[#06142e] mb-6">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
