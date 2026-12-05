import Image from "next/image";
import { Package } from "lucide-react";
import { getItemIconUrl } from "@/lib/item-icons";
import type { WikiItem, WikiRecipe } from "@/features/wiki/data/wiki-live-content";

type WikiItemIconSize = "sm" | "md" | "lg";

const itemIconClasses: Record<WikiItemIconSize, { frame: string; image: string; fallback: number }> = {
  sm: { frame: "size-8", image: "size-6", fallback: 15 },
  md: { frame: "size-11", image: "size-9", fallback: 18 },
  lg: { frame: "size-16", image: "size-14", fallback: 23 },
};

export function WikiItemIcon({ item, size = "md" }: { item: WikiItem; size?: WikiItemIconSize }) {
  const classes = itemIconClasses[size];

  return (
    <span className={`flex ${classes.frame} shrink-0 items-center justify-center rounded-[5px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)]`}>
      {item.iconId ? (
        <Image
          src={getItemIconUrl(item.iconId)}
          alt={item.name}
          width={56}
          height={56}
          unoptimized
          className={`${classes.image} object-contain [image-rendering:pixelated]`}
        />
      ) : (
        <Package size={classes.fallback} className="text-[color:var(--wiki-faint)]" aria-hidden="true" />
      )}
    </span>
  );
}

export function WikiItemLine({ item, amount, detail }: { item: WikiItem; amount?: number; detail?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <WikiItemIcon item={item} size="sm" />
      <span className="min-w-0">
        <strong className="block break-words text-[12px] font-semibold text-[color:var(--wiki-text)]">{item.name}</strong>
        {amount != null ? <span className="mt-0.5 block text-[11px] text-[color:var(--wiki-gold)]">x{amount}</span> : null}
        {detail ? <span className="mt-0.5 block text-[11px] leading-4 text-[color:var(--wiki-muted)]">{detail}</span> : null}
      </span>
    </span>
  );
}

export function WikiDataTable({
  columns,
  rows,
  minWidth = "min-w-[620px]",
}: {
  columns: string[];
  rows: string[][];
  minWidth?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)]">
      <div className="overflow-x-auto">
        <table className={`w-full ${minWidth} border-collapse text-left`}>
          <thead className="bg-[color:var(--wiki-panel-strong)]">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="border-b border-[color:var(--wiki-border)] px-4 py-3 text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`} className="border-b border-[color:var(--wiki-border-soft)] last:border-b-0">
                {row.map((cell, cellIndex) => (
                  <td key={`${rowIndex}-${cellIndex}`} className={`px-4 py-3 text-[13px] leading-5 ${cellIndex === 0 ? "font-semibold text-[color:var(--wiki-text)]" : "text-[color:var(--wiki-muted)]"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function WikiRecipeTable({ recipes }: { recipes: WikiRecipe[] }) {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)]">
      <div className="hidden grid-cols-[minmax(220px,0.78fr)_minmax(0,1.22fr)] border-b border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] px-4 py-3 text-[11px] font-bold uppercase text-[color:var(--wiki-faint)] sm:grid">
        <span>Crafted item</span>
        <span>Materials</span>
      </div>
      {recipes.map((entry) => (
        <div key={`${entry.output.vnum}-${entry.output.name}`} className="grid min-w-0 gap-4 border-b border-[color:var(--wiki-border-soft)] px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(220px,0.78fr)_minmax(0,1.22fr)] sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <WikiItemIcon item={entry.output} size="md" />
            <div className="min-w-0">
              <p className="break-words text-[13px] font-bold text-[color:var(--wiki-text)]">{entry.output.name}</p>
              <p className="mt-1 text-[11px] text-[color:var(--wiki-gold)]">Produces x{entry.amount}</p>
              {entry.additionalOutputs?.map((additional) => <p key={additional.item.vnum} className="mt-1 text-[11px] text-[color:var(--wiki-muted)]">Also: {additional.item.name} x{additional.amount}</p>)}
            </div>
          </div>
          <ul className="grid min-w-0 gap-2 sm:grid-cols-2">
            {entry.materials.map((ingredient) => (
              <li key={`${entry.output.vnum}-${ingredient.item.vnum}`} className="min-w-0">
                <WikiItemLine item={ingredient.item} amount={ingredient.amount} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
