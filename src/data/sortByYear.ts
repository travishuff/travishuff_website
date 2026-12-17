/** Newest first; entries without a known year go last. Stable for equal years. */
export function sortByYearDesc<T extends { year?: number }>(items: ReadonlyArray<T>): T[] {
  return [...items].sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
}
