/**
 * Shows the scrollbar of an element with `data-scrollbar` while the element
 * scrolls, then hides it again. `styles/scrollbar.css` has the styles.
 *
 * @param scrollArea - Element that scrolls.
 */
export function showScrollbarOnScroll(scrollArea: HTMLElement): void {
  let hideTimer: ReturnType<typeof setTimeout> | undefined
  scrollArea.addEventListener(
    'scroll',
    () => {
      scrollArea.dataset['scrolling'] = ''
      clearTimeout(hideTimer)
      hideTimer = setTimeout(() => {
        delete scrollArea.dataset['scrolling']
      }, 700)
    },
    { passive: true },
  )
}
