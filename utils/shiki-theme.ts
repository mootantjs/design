/**
 * Shiki theme in the shape that Astro takes in `markdown.shikiConfig.theme` and
 * in the `theme` prop of its `Code` component. The package does not depend on
 * Shiki, so the theme is a plain object.
 */
interface ShikiTheme {
  tokenColors: { settings: { foreground: string }; scope: string[] | string }[]
  colorReplacements: Record<string, string>
  colors: Record<string, string>
  type: 'light' | 'dark'
  name: string
}

/**
 * Terminal colors of the theme by their Shiki names, with the variables from
 * `styles/colors.css`.
 */
const TERMINAL_COLORS = [
  ['terminal.ansiBlack', 'var(--color-code-ansi-black)'],
  ['terminal.ansiRed', 'var(--color-code-ansi-red)'],
  ['terminal.ansiGreen', 'var(--color-code-ansi-green)'],
  ['terminal.ansiYellow', 'var(--color-code-ansi-yellow)'],
  ['terminal.ansiBlue', 'var(--color-code-ansi-blue)'],
  ['terminal.ansiMagenta', 'var(--color-code-ansi-magenta)'],
  ['terminal.ansiCyan', 'var(--color-code-ansi-cyan)'],
  ['terminal.ansiWhite', 'var(--color-code-ansi-white)'],
  ['terminal.ansiBrightBlack', 'var(--color-code-ansi-bright-black)'],
  ['terminal.ansiBrightRed', 'var(--color-code-ansi-bright-red)'],
  ['terminal.ansiBrightGreen', 'var(--color-code-ansi-bright-green)'],
  ['terminal.ansiBrightYellow', 'var(--color-code-ansi-bright-yellow)'],
  ['terminal.ansiBrightBlue', 'var(--color-code-ansi-bright-blue)'],
  ['terminal.ansiBrightMagenta', 'var(--color-code-ansi-bright-magenta)'],
  ['terminal.ansiBrightCyan', 'var(--color-code-ansi-bright-cyan)'],
  ['terminal.ansiBrightWhite', 'var(--color-code-ansi-bright-white)'],
] as const

/**
 * Builds the hex stand-in of a terminal color. Shiki swaps colors that are not
 * hex, such as CSS variables, for stand-ins in the theme object itself and
 * loses the swap when it loads the theme again, as Astro does, so ANSI output
 * would show the stand-ins. Hex stand-ins of our own, mapped back with
 * `colorReplacements`, stay as they are.
 *
 * @param index - Position of the color among the terminal colors.
 * @returns Color such as `#000001`.
 */
function getStandIn(index: number): string {
  return `#${(index + 1).toString(16).padStart(6, '0')}`
}

/**
 * Shiki theme of Mootant code. It colors code with the `--color-code-*`
 * variables from `styles/colors.css`, so it follows the page theme. It
 * highlights quietly, as the HTML report does: keywords and comments are
 * dimmed, and everything else, operators and the inside of strings and regular
 * expressions included, keeps the color of the text.
 */
export let shikiTheme: ShikiTheme = {
  tokenColors: [
    {
      scope: [
        'keyword',
        'storage',
        'constant.language',
        'variable.language',
        'keyword.operator.new',
        'keyword.operator.expression',
      ],
      settings: { foreground: 'var(--color-code-token-keyword)' },
    },
    {
      scope: [
        'keyword.operator',
        'storage.type.function.arrow',
        'string keyword',
      ],
      settings: { foreground: 'var(--color-code-foreground)' },
    },
    {
      settings: { foreground: 'var(--color-code-token-comment)' },
      scope: 'comment',
    },
  ],
  colors: {
    'editor.foreground': 'var(--color-code-foreground)',
    'editor.background': 'var(--color-code-background)',
    ...Object.fromEntries(
      TERMINAL_COLORS.map(([key], index) => [key, getStandIn(index)]),
    ),
  },
  colorReplacements: Object.fromEntries(
    TERMINAL_COLORS.map(([, value], index) => [getStandIn(index), value]),
  ),
  name: 'css-variables',
  type: 'dark',
}
