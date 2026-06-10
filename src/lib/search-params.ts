export type PageSearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function resolveSearchQuery(
  searchParams?: PageSearchParams,
  paramName = "search",
): Promise<string> {
  const resolvedSearchParams = await searchParams;
  const value = resolvedSearchParams?.[paramName];
  const searchValue = Array.isArray(value) ? value[0] : value;
  return typeof searchValue === "string" ? searchValue.trim() : "";
}
