/**
 * Restores the page theme before paint. Head embeds this function in the page,
 * so its dependencies must stay inside its body.
 */
export function initializeTheme(): void {
  let script = document.querySelector('script[data-mootant-theme]')
  if (!script && !document.querySelector('[data-mootant-toggle-theme]')) {
    return
  }
  script?.setAttribute('data-mootant-theme', 'ready')

  let root = document.documentElement
  let theme = {
    restore(): void {
      let selected = root.dataset['theme']
      try {
        let stored = localStorage.getItem('theme')
        if (stored === 'dark' || stored === 'light') {
          selected = stored
        }
      } catch {
        /* Storage may be unavailable in an embedded site. */
      }
      if (selected !== 'light' && selected !== 'dark') {
        selected =
          matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      }
      root.dataset['theme'] = selected
    },
    /* Head puts the color of each theme on the meta tag. */
    updateColor(): void {
      let meta = document.querySelector<HTMLMetaElement>(
        'meta[name="theme-color"][data-light][data-dark]',
      )
      if (meta) {
        meta.content =
          meta.dataset[root.dataset['theme'] === 'dark' ? 'dark' : 'light'] ??
          meta.content
      }
    },
  }

  theme.restore()
  theme.updateColor()
  let observer = new MutationObserver(theme.updateColor)
  observer.observe(root, { attributeFilter: ['data-theme'] })
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      theme.restore()
    }
  })
}
