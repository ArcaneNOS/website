export type WikiTocItem = {
  label: string;
  href: string;
};

export function WikiToc({ title, items }: { title: string; items: WikiTocItem[] }) {
  return (
    <aside className="hidden xl:sticky xl:top-[92px] xl:block xl:max-h-[calc(100dvh-116px)] xl:self-start xl:overflow-y-auto xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-6">
      <div className="pt-[2px]">
        <h2 className="mb-4 text-[10px] font-bold uppercase text-[color:var(--wiki-faint)]">{title}</h2>
        <nav className="space-y-1 text-[12px] font-medium text-[color:var(--wiki-muted)]">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="block min-h-9 rounded-[4px] border-l border-transparent px-3 py-2 outline-2 outline-transparent transition-colors hover:border-[color:var(--wiki-accent)] hover:bg-[color:var(--wiki-panel)] hover:text-[color:var(--wiki-link)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
