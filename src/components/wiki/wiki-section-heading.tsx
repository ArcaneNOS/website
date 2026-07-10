import type { LucideIcon } from "lucide-react";

export function WikiSectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-[20px] font-semibold text-[color:var(--wiki-text)]">
      <Icon size={18} strokeWidth={2} className="text-[color:var(--wiki-accent)]" />
      {title}
    </h2>
  );
}
