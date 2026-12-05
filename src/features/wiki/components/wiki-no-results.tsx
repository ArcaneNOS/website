export function WikiNoResults({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
      {message}
    </div>
  );
}
