import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { wikiIcons, type WikiIconName } from "@/features/wiki/components/wiki-icons";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import type { WikiSidebarActiveItem } from "@/features/wiki/wiki-sidebar-sections";

export type WikiGuideStat = {
  label: string;
  value: string;
  detail?: string;
};

export type WikiGuideBullet = {
  title?: string;
  body: string;
};

export type WikiGuideStep = {
  title: string;
  body: string;
};

export type WikiGuideTable = {
  title?: string;
  note?: string;
  columns: string[];
  rows: string[][];
};

export type WikiGuideCallout = {
  title: string;
  body: string;
  tone?: "info" | "success" | "warning";
};

export type WikiGuideLink = {
  label: string;
  description: string;
  href: string;
};

export type WikiGuideSection = {
  id: string;
  title: string;
  icon: WikiIconName;
  intro?: string[];
  stats?: WikiGuideStat[];
  callout?: WikiGuideCallout;
  bullets?: WikiGuideBullet[];
  steps?: WikiGuideStep[];
  tables?: WikiGuideTable[];
  links?: WikiGuideLink[];
};

export type WikiPlayerGuideDefinition = {
  activeItem: WikiSidebarActiveItem;
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: WikiGuideSection[];
};

function StatGrid({ stats }: { stats: WikiGuideStat[] }) {
  return (
    <dl className="grid border-y border-[color:var(--wiki-border)] sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={`${stat.label}-${stat.value}`}
          className="border-b border-[color:var(--wiki-border-soft)] px-4 py-4 sm:border-r xl:last:border-r-0"
        >
          <dt className="text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">
            {stat.label}
          </dt>
          <dd className="mt-2 text-[23px] font-semibold leading-none text-[color:var(--wiki-accent)]">
            {stat.value}
          </dd>
          {stat.detail ? (
            <p className="mt-2 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">
              {stat.detail}
            </p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}

function GuideCallout({ callout }: { callout: WikiGuideCallout }) {
  const tone = callout.tone ?? "info";
  const Icon = tone === "warning" ? TriangleAlert : tone === "success" ? CheckCircle2 : Info;
  const toneClass =
    tone === "warning"
      ? "border-amber-400/25 bg-amber-400/10"
      : tone === "success"
        ? "border-emerald-400/25 bg-emerald-400/10"
        : "border-[color:var(--wiki-accent)]/25 bg-[color:var(--wiki-accent-soft)]";

  return (
    <div className={`flex gap-3 rounded-md border px-4 py-4 ${toneClass}`}>
      <Icon size={19} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-accent)]" />
      <div className="min-w-0">
        <p className="text-[13px] font-extrabold text-[color:var(--wiki-text)]">{callout.title}</p>
        <p className="mt-1 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{callout.body}</p>
      </div>
    </div>
  );
}

function BulletList({ bullets }: { bullets: WikiGuideBullet[] }) {
  return (
    <ul className="border-y border-[color:var(--wiki-border)]">
      {bullets.map((bullet, index) => (
        <li
          key={`${bullet.title ?? "item"}-${index}`}
          className="flex gap-3 border-b border-[color:var(--wiki-border-soft)] px-1 py-4 last:border-b-0"
        >
          <CheckCircle2 size={17} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-accent)]" />
          <p className="text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {bullet.title ? <strong className="font-extrabold text-[color:var(--wiki-text)]">{bullet.title}: </strong> : null}
            {bullet.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

function StepList({ steps }: { steps: WikiGuideStep[] }) {
  return (
    <ol className="border-l border-[color:var(--wiki-border)] pl-5">
      {steps.map((step, index) => (
        <li
          key={`${step.title}-${index}`}
          className="relative border-b border-[color:var(--wiki-border-soft)] py-4 last:border-b-0"
        >
          <span className="absolute -left-[29px] top-4 flex size-4 items-center justify-center rounded-full bg-[color:var(--wiki-accent)] text-[9px] font-bold text-[color:var(--wiki-accent-ink)]">
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="text-[14px] font-extrabold text-[color:var(--wiki-text)]">{step.title}</p>
            <p className="mt-1 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function GuideTable({ table }: { table: WikiGuideTable }) {
  return (
    <div className="overflow-hidden rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)]">
      {table.title ? (
        <div className="border-b border-[color:var(--wiki-border-soft)] px-4 py-3">
          <h3 className="text-[14px] font-extrabold text-[color:var(--wiki-text)]">{table.title}</h3>
          {table.note ? (
            <p className="mt-1 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{table.note}</p>
          ) : null}
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead className="bg-[color:var(--wiki-panel-strong)]">
            <tr>
              {table.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="border-b border-[color:var(--wiki-border-soft)] px-4 py-3 text-[11px] font-extrabold uppercase text-[color:var(--wiki-faint)]"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={`${table.title ?? "table"}-${rowIndex}`} className="align-top odd:bg-white/[0.015]">
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className={`border-b border-[color:var(--wiki-border-soft)] px-4 py-3 text-[13px] font-semibold leading-5 text-[color:var(--wiki-muted)] last:border-r-0 ${
                      cellIndex === 0 ? "font-extrabold text-[color:var(--wiki-text)]" : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!table.title && table.note ? (
        <p className="border-t border-[color:var(--wiki-border-soft)] px-4 py-3 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">
          {table.note}
        </p>
      ) : null}
    </div>
  );
}

function GuideLinks({ links }: { links: WikiGuideLink[] }) {
  return (
    <div className="grid border-y border-[color:var(--wiki-border)] sm:grid-cols-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex min-h-[78px] items-center justify-between gap-4 border-b border-[color:var(--wiki-border-soft)] px-3 py-4 odd:sm:border-r hover:bg-white/[0.025]"
        >
          <span className="min-w-0">
            <span className="block text-[14px] font-extrabold text-[color:var(--wiki-text)]">{link.label}</span>
            <span className="mt-1 block text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{link.description}</span>
          </span>
          <ArrowRight size={18} strokeWidth={2} className="shrink-0 text-[color:var(--wiki-accent)] transition-transform group-hover:translate-x-1" />
        </Link>
      ))}
    </div>
  );
}

export async function WikiPlayerGuide({ guide }: { guide: WikiPlayerGuideDefinition }) {
  const wikiT = await getTranslations("wiki");
  const tocItems = guide.sections.map((section) => ({ label: section.title, href: `#${section.id}` }));

  return (
    <WikiPageShell
      activeItem={guide.activeItem}
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader eyebrow={guide.eyebrow} title={guide.title} subtitle={guide.subtitle} subtitleMaxWidthClassName="max-w-[760px]" />

      <div className="mt-4 inline-flex items-center gap-2 rounded-[4px] border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-2.5 py-1.5 text-[10px] uppercase text-[color:var(--wiki-faint)]">
        <CheckCircle2 size={12} className="text-[color:var(--wiki-success)]" /> Live values checked {guide.lastUpdated}
      </div>

      <div className="mt-8 border-b border-[color:var(--wiki-border)]">
        {guide.sections.map((section, sectionIndex) => {
          const Icon = wikiIcons[section.icon];

          return (
            <section key={section.id} id={section.id} className="grid scroll-mt-28 gap-5 border-t border-[color:var(--wiki-border)] py-8 lg:grid-cols-[185px_minmax(0,1fr)] lg:gap-7">
              <header className="min-w-0 lg:border-r lg:border-[color:var(--wiki-border-soft)] lg:pr-6">
                <p className="mb-3 font-[family-name:var(--font-wiki-mono)] text-[10px] text-[color:var(--wiki-faint)]">{String(sectionIndex + 1).padStart(2, "0")} / {String(guide.sections.length).padStart(2, "0")}</p>
                <WikiSectionHeading icon={Icon} title={section.title} />
              </header>

              <div className="min-w-0">
                {section.intro?.length ? (
                  <div className="mb-4 grid gap-2">
                    {section.intro.map((paragraph, index) => (
                      <p key={`${section.id}-intro-${index}`} className="max-w-[820px] text-[14px] leading-7 text-[color:var(--wiki-muted)]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}

                <div className="grid min-w-0 gap-4">
                  {section.stats?.length ? <StatGrid stats={section.stats} /> : null}
                  {section.callout ? <GuideCallout callout={section.callout} /> : null}
                  {section.steps?.length ? <StepList steps={section.steps} /> : null}
                  {section.bullets?.length ? <BulletList bullets={section.bullets} /> : null}
                  {section.tables?.map((table, index) => <GuideTable key={`${section.id}-table-${index}`} table={table} />)}
                  {section.links?.length ? <GuideLinks links={section.links} /> : null}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <WikiBackLink label="Back to" title={wikiT("title")} />
    </WikiPageShell>
  );
}
