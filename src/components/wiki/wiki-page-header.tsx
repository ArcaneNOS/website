type WikiPageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  subtitleMaxWidthClassName?: string;
};

export function WikiPageHeader({
  eyebrow,
  title,
  subtitle,
  subtitleMaxWidthClassName = "max-w-[650px]",
}: WikiPageHeaderProps) {
  return (
    <header>
      <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-accent)]">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
        {title}
      </h1>
      <p className={`mt-3 ${subtitleMaxWidthClassName} text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]`}>
        {subtitle}
      </p>
    </header>
  );
}
