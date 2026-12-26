/**
 * Restores the scroll position of the sidebar before paint and saves it for the
 * next page. Sidebar embeds this function in the page right after its links, so
 * its dependencies must stay inside its body.
 */
export function restoreSidebarScroll(): void {
  let scrollArea = document.querySelector<HTMLElement>('[data-mootant-sidebar]')
  if (!scrollArea) {
    return
  }

  /* Sites on one origin, such as plugin sites under mootant.org, keep their
     positions apart by the base of the site. */
  let storageKey = `sidebar-scroll:${scrollArea.dataset['mootantSidebar']!}`
  let position = {
    restore(): void {
      try {
        scrollArea.scrollTop = Number(sessionStorage.getItem(storageKey))
      } catch {
        /* Browsers that block site data throw on any access to the storage. */
      }
    },
    save(): void {
      try {
        sessionStorage.setItem(storageKey, String(scrollArea.scrollTop))
      } catch {
        /* Without the storage, the next page starts from the top. */
      }
    },
  }

  position.restore()
  window.addEventListener('pagehide', position.save)

  /* Chrome can render the next page while the pointer is still on its link, as
     Astro's `clientPrerender` asks it to. Such a page reads the position before
     this one is left, so the position is also saved after each scroll and read
     again when the page is shown. */
  scrollArea.addEventListener('scrollend', position.save)
  document.addEventListener('prerenderingchange', position.restore)
}
