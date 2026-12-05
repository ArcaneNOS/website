import type { LucideIcon } from "lucide-react";

export function WikiSectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <h2 className="flex min-w-0 items-start gap-2.5 text-[19px] font-semibold leading-6 text-[color:var(--wiki-text)]">
      <Icon size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-accent)]" />
      <span className="min-w-0 break-words">{title}</span>
    </h2>
  );
}
