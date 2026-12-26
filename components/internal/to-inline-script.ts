/**
 * Turns a function into the text of an inline script that calls it. The
 * component that embeds the script and Head, which adds the hash of the script
 * to the policy of the site, must get the same text.
 *
 * @param run - Function that uses nothing from outside its body.
 * @returns Text of the script.
 */
export function toInlineScript(run: () => void): string {
  return `(${run.toString()})()`
}
