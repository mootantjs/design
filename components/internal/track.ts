/**
 * Name of the event that reports a user action.
 */
export const TRACK_EVENT = 'mootant:track'

/**
 * Data of the event that reports a user action.
 */
export interface TrackDetail {
  /**
   * Name of the action: an object and what happened to it.
   */
  name: string
}

/**
 * Reports a user action, such as a copied command, with a bubbling
 * `mootant:track` event. Components send nothing to analytics themselves: a
 * site passes its analytics with `onTrack` from `@mootant/design/client`.
 *
 * @param target - Element of the action.
 * @param name - Name of the action, such as `search: opened`.
 */
export function track(target: EventTarget, name: string): void {
  target.dispatchEvent(
    new CustomEvent<TrackDetail>(TRACK_EVENT, {
      detail: { name },
      bubbles: true,
    }),
  )
}
