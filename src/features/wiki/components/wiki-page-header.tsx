type WikiPageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  subtitleMaxWidthClassName?: string;
  bordered?: boolean;
};

export function WikiPageHeader({
  eyebrow,
  title,
  subtitle,
  subtitleMaxWidthClassName = "max-w-[650px]",
  bordered = true,
}: WikiPageHeaderProps) {
  return (
    <header className={bordered ? "border-b border-[color:var(--wiki-border)] pb-7" : ""}>
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase text-[color:var(--wiki-accent)] before:block before:h-px before:w-5 before:bg-[color:var(--wiki-accent)]">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] text-[color:var(--wiki-text)] sm:text-[42px]">
        {title}
      </h1>
      <p className={`mt-4 ${subtitleMaxWidthClassName} text-[14px] leading-7 text-[color:var(--wiki-muted)] sm:text-[15px]`}>
        {subtitle}
      </p>
    </header>
  );
}
