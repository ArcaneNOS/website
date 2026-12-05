import { ChevronRight } from "lucide-react";

export function WikiBackLink({ label, title }: { label: string; title: string }) {
  return (
    <a
      href="/wiki"
      className="mt-6 flex min-h-[64px] items-center justify-between gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 transition-colors hover:border-[color:var(--wiki-accent)]"
    >
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{label}</span>
        <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{title}</span>
      </span>
      <ChevronRight size={18} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-muted)]" />
    </a>
  );
}
