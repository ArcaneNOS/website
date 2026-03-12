const DEFAULT_TTL_MS = 60_000;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

/**
 * Creates a cached fetch function with TTL-based invalidation.
 * The cache is module-scoped (client-side only).
 */
export function createCachedFetch<T>(
  fetcher: () => Promise<T>,
  ttlMs = DEFAULT_TTL_MS,
): () => Promise<T> {
  let cache: CacheEntry<T> | null = null;

  return async () => {
    const now = Date.now();
    if (cache && now - cache.timestamp < ttlMs) {
      return cache.data;
    }

    const data = await fetcher();
    cache = { data, timestamp: now };
    return data;
  };
}
