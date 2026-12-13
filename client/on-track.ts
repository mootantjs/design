import type { TrackDetail } from '../components/internal/track'

import { TRACK_EVENT } from '../components/internal/track'

/**
 * Passes the user actions that the components report to the analytics of the
 * site. An action is either a `mootant:track` event from a component or a click
 * on an element with `data-track`, such as the GitHub link in the header. A
 * middle click on such a link opens it in a new tab, so it counts too.
 *
 * @param callback - Sends the name of an action, such as `search: opened`, to
 *   the analytics.
 * @returns Function that stops passing the actions.
 */
export function onTrack(callback: (name: string) => void): () => void {
  function handleTrack(event: Event): void {
    callback((event as CustomEvent<TrackDetail>).detail.name)
  }

  function handleClick(event: MouseEvent): void {
    if (!(event.target instanceof Element)) {
      return
    }
    let selector = event.type === 'click' ? '[data-track]' : 'a[data-track]'
    let name = event.target.closest<HTMLElement>(selector)?.dataset['track']
    if (name && (event.type === 'click' || event.button === 1)) {
      callback(name)
    }
  }

  document.addEventListener(TRACK_EVENT, handleTrack)
  document.addEventListener('click', handleClick)
  document.addEventListener('auxclick', handleClick)
  return () => {
    document.removeEventListener(TRACK_EVENT, handleTrack)
    document.removeEventListener('click', handleClick)
    document.removeEventListener('auxclick', handleClick)
  }
}
