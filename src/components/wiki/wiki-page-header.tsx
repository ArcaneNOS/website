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
      <p className="text-[11px] font-bold uppercase text-[color:var(--wiki-accent)]">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-[32px] font-semibold leading-tight text-[color:var(--wiki-text)] sm:text-[40px]">
        {title}
      </h1>
      <p className={`mt-3 ${subtitleMaxWidthClassName} text-[14px] leading-7 text-[color:var(--wiki-muted)]`}>
        {subtitle}
      </p>
    </header>
  );
}
