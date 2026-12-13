/**
 * Entry of the docs search index: one section of a docs page. The index that
 * the `Search` component loads is a JSON array of these entries.
 */
export interface SearchDocument {
  /**
   * Titles above the section: for example, the sidebar group, the page and, for
   * a third level heading, its second level heading.
   */
  titles: string[]

  /**
   * Heading of the section, or the page title for the text before the first
   * heading.
   */
  title: string

  /**
   * Plain text of the section.
   */
  text: string

  /**
   * Address of the section: the page and the id of its heading. A relative
   * address is resolved against the address of the index.
   */
  url: string
}
