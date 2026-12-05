export function WikiBulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-accent)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
