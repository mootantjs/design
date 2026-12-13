import type { SearchSection } from './rehype-search-sections'
import type { SearchDocument } from './search-document'

/**
 * Turns the sections of one docs page into entries of the search index.
 *
 * @param sections - Sections of the page from the `searchSections` field that
 *   `rehypeSearchSections` adds to its frontmatter.
 * @param url - Address of the page.
 * @param titles - Titles above the page's own headings, the page title last.
 * @returns Entries of the page, in its order.
 */
export function getSearchDocuments(
  sections: readonly SearchSection[],
  url: string,
  titles: readonly string[],
): SearchDocument[] {
  return sections.map(({ headings, text, id }) => ({
    titles: [...titles, ...headings].slice(0, -1),
    title: headings.at(-1) ?? titles.at(-1) ?? '',
    url: id ? `${url}#${id}` : url,
    text,
  }))
}
