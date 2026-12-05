import type { ReactNode } from "react";

type WikiGroupSectionProps = {
  anchor: string;
  title: string;
  gridClassName?: string;
  children: ReactNode;
};

export function WikiGroupSection({
  anchor,
  title,
  gridClassName = "mt-4 grid gap-5",
  children,
}: WikiGroupSectionProps) {
  return (
    <section id={anchor} className="scroll-mt-28">
      <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{title}</h2>
      <div className={gridClassName}>{children}</div>
    </section>
  );
}
