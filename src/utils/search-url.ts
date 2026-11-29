type SearchState = { q?: string; format?: string; category?: string };
const keys = ['q', 'format', 'category'] as const;

/** Search terms and filters belong to the browser fragment, including in shared links. */
export function searchFragment(state: SearchState): string {
  const params = new URLSearchParams();
  for (const key of keys) {
    const value = state[key]?.trim();
    if (value) params.set(key, value);
  }
  return params.size ? '#' + params.toString() : '';
}

/** Move old bookmarks into the fragment while preserving unrelated query parameters. */
export function migrateSearchUrl(url: URL): void {
  if (!keys.some(key => url.searchParams.has(key))) return;
  const params = new URLSearchParams(url.hash.slice(1));
  const state: SearchState = {};
  for (const key of keys) {
    state[key] = params.get(key) ?? url.searchParams.get(key) ?? '';
    url.searchParams.delete(key);
  }
  url.hash = searchFragment(state);
}
