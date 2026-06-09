export type WikiTocItem = {
  label: string;
  href: string;
};

export function WikiToc({ title, items }: { title: string; items: WikiTocItem[] }) {
  return (
    <aside className="hidden xl:sticky xl:top-[102px] xl:block xl:max-h-[calc(100dvh-130px)] xl:self-start xl:overflow-y-auto xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="pt-[2px]">
        <h2 className="mb-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[color:var(--wiki-faint)]">{title}</h2>
        <nav className="space-y-4 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="block transition-colors hover:text-[color:var(--wiki-link)]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
