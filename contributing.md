# Contributing

`@mootant/design` contains the Astro components and visual assets shared across
Mootant projects. For import paths and usage examples, see the
[README](readme.md).

## Reporting Issues

Search the [existing issues](https://github.com/mootantjs/design/issues) before
opening a new one. For a bug, include the package version, the import path, the
smallest example that reproduces it, and what you expected to happen. For a
rendering issue, include the Astro version, browser and a screenshot that shows
the problem.

## Development

Use Node.js 26 and pnpm 12 to match CI. The package supports Node.js 22.23.4 and
later. Clone your fork and run the following commands from its root.

```sh
pnpm install --frozen-lockfile
pnpm test
```

## Project Structure

| Directory     | Contents                                                 |
| ------------- | -------------------------------------------------------- |
| `components/` | Astro components with their scoped styles                |
| `client/`     | Browser helpers that `client/index.ts` exports           |
| `utils/`      | Build helpers that `index.ts` exports                    |
| `styles/`     | Global styles, design tokens and font declarations       |
| `icons/`      | Individual SVG icons                                     |
| `branding/`   | Adaptive logo and wordmark, plus light and dark variants |
| `fonts/`      | WOFF2 files used by the font declarations                |

The package ships these source files directly. Follow the existing naming, such
as `Wordmark.astro` for a component and `player-play.svg` for an icon. Their
filenames form part of the public import paths declared in `package.json`, so a
new component or icon needs no export. `index.ts` exports only the build helpers
from `utils/`, and `client/index.ts` the browser helpers from `client/`. Do not
add components to them: a page that imports one component from the root would
get the styles of all of them.

Pass `class` and other HTML attributes of a component to its root element. Take
visible and accessible text from props with English defaults instead of writing
it in the markup. Projects that use the package type-check its `.ts` files with
their own TypeScript settings, so keep these files free of types from packages
that a project may not have, such as `shiki` or `hast`.

Components do not call analytics. Report a user action with `track()` from
`components/internal/track.ts`, or mark a link with `data-track`: the site
passes both to its analytics with `onTrack`. Name an action after an object and
what happened to it, such as `search: opened`.

A script that must run before paint is a function in `components/internal/` that
uses nothing from outside its body. Embed it with `toInlineScript()` and
`is:inline`, and add it to the list in `Head.astro`: with `csp`, `Head` adds the
hashes of these scripts to the policy of the site.

Keep component-specific styles in the `.astro` file and use the existing color,
size and spacing variables from `styles/`. Add a variable to `styles/colors.css`
instead of writing a color in a component. To check a visual change, render the
component in an Astro page that imports `@mootant/design/styles/index.css`.
Compare the light and dark themes. For links and buttons, also check keyboard
focus and activation.

## Checks

`pnpm test` runs the same checks as CI on pull requests and pushes to `main`.
During development you can run a single check.

```sh
pnpm test:astro     # Astro component diagnostics
pnpm test:css       # Stylelint for CSS and Astro files
pnpm test:format    # Prettier
pnpm test:js        # ESLint
pnpm test:packages  # Dependency deduplication
pnpm test:spelling  # Spell check
pnpm test:types     # TypeScript
pnpm test:usage     # Unused files, exports and dependencies
```

## Commits and Pull Requests

Use Conventional Commits for commit messages and pull request titles. Start the
subject with a lowercase letter, as in `fix: preserve keyboard focus on cards`.
To enable the local commit message hook, run `pnpm exec simple-git-hooks`.

In the pull request, describe what changes for someone using the package. For a
visual change, before-and-after screenshots help reviewers compare the result.
Update the README examples when a public import or component prop changes.

## License

Contributions are licensed under the [MIT License](license.md).
