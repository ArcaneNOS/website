import { slugify } from "@/lib/slugify";

export function filterBySearch<T>(
  items: T[],
  searchQuery: string,
  getSearchableParts: (item: T) => Array<string | null | undefined>,
): T[] {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) => {
    const searchableText = getSearchableParts(item)
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function groupByCategory<C extends string, T>(
  items: T[],
  order: readonly C[],
  getCategory: (item: T) => C,
): Array<{ category: C; anchor: string; items: T[] }> {
  return order
    .map((category) => ({
      category,
      anchor: slugify(category),
      items: items.filter((item) => getCategory(item) === category),
    }))
    .filter((group) => group.items.length > 0);
}
