import type { LucideIcon } from "lucide-react";

export function WikiSectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-accent)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}
