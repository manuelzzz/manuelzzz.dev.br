import type { CollectionEntry } from 'astro:content';

/**
 * Ordena entradas de changelog da mais recente para a mais antiga,
 * usando o id como desempate determinístico para datas iguais.
 */
export function sortChangelogEntries(entries: CollectionEntry<'changelog'>[]): CollectionEntry<'changelog'>[] {
  return [...entries].sort((a, b) => {
    const dateDiff = b.data.date.valueOf() - a.data.date.valueOf();
    if (dateDiff !== 0) return dateDiff;
    return b.id.localeCompare(a.id);
  });
}
