import Image from "next/image";
import { Package } from "lucide-react";
import { getItemIconUrl } from "@/lib/item-icons";
import type { WikiItem, WikiRecipe } from "@/data/wiki-live-content";

export function WikiItemIcon({ item }: { item: WikiItem }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-[4px] border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
      {item.iconId ? (
        <Image
          src={getItemIconUrl(item.iconId)}
          alt=""
          width={32}
          height={32}
          unoptimized
          className="size-8 object-contain [image-rendering:pixelated]"
        />
      ) : (
        <Package size={18} className="text-[color:var(--wiki-faint)]" aria-hidden="true" />
      )}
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
      <div className="hidden grid-cols-[minmax(220px,0.8fr)_minmax(320px,1.2fr)] border-b border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] px-4 py-3 text-[11px] font-bold uppercase text-[color:var(--wiki-faint)] sm:grid">
        <span>Crafted item</span>
        <span>Materials</span>
      </div>
      {recipes.map((entry) => (
        <div key={`${entry.output.vnum}-${entry.output.name}`} className="grid gap-3 border-b border-[color:var(--wiki-border-soft)] px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(220px,0.8fr)_minmax(320px,1.2fr)] sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <WikiItemIcon item={entry.output} />
            <div className="min-w-0">
              <p className="break-words text-[13px] font-bold text-[color:var(--wiki-text)]">{entry.output.name}</p>
              <p className="mt-1 text-[11px] text-[color:var(--wiki-gold)]">x{entry.amount} / item {entry.output.vnum}</p>
              {entry.additionalOutputs?.map((additional) => <p key={additional.item.vnum} className="mt-1 text-[11px] text-[color:var(--wiki-gold)]">+ {additional.item.name} x{additional.amount}</p>)}
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[color:var(--wiki-muted)]">
            {entry.materials.map((ingredient) => (
              <li key={`${entry.output.vnum}-${ingredient.item.vnum}`} className="whitespace-normal">
                <strong className="font-semibold text-[color:var(--wiki-text)]">{ingredient.item.name}</strong> x{ingredient.amount}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
