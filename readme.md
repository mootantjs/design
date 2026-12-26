# Mootant Design

<a href="https://raw.githubusercontent.com/mootantjs/design/main/branding/logo-light.svg#gh-light-mode-only">
  <img
    src="https://raw.githubusercontent.com/mootantjs/design/main/branding/logo-light.svg"
    alt="Mootant Logo"
    align="right"
    width="160"
  />
</a>

<a href="https://raw.githubusercontent.com/mootantjs/design/main/branding/logo-dark.svg#gh-dark-mode-only">
  <img
    src="https://raw.githubusercontent.com/mootantjs/design/main/branding/logo-dark.svg"
    alt="Mootant Logo"
    align="right"
    width="160"
  />
</a>

[![Version](https://img.shields.io/npm/v/@mootant/design.svg?color=b8f12a&labelColor=f4f2ec)](https://npmjs.com/package/@mootant/design)
[![GitHub License](https://img.shields.io/badge/license-MIT-232428.svg?color=b8f12a&labelColor=f4f2ec)](https://github.com/mootantjs/design/blob/main/license.md)

Shared UI for Mootant.

Use the buttons, cards and badges from the Mootant documentation in your own
Astro pages. The shared styles cover typography, spacing and color in light and
dark themes. Tools that generate HTML reports can also read the CSS, SVG icons
and fonts directly from the package.

## Installation

```sh
pnpm add @mootant/design
```

The components work with Astro 7.4.14 or later in the 7.x series. CSS, SVG and
font files can also be used independently.

## Astro

Import the global styles once in your layout. They define the color palette,
typography, spacing, sizes and base element styles. Set `data-theme="dark"` on
the root element to select the dark palette.

Import each component and icon by its own path. The package root exports only
build helpers: when a page imports one component through a shared index file,
Astro adds the styles of every component in that file to the page.

```astro
---
import Container from '@mootant/design/components/Container.astro'
import Badge from '@mootant/design/components/Badge.astro'
import GithubIcon from '@mootant/design/icons/github.svg'
import '@mootant/design/styles/index.css'
---

<Container>
  <Badge icon={GithubIcon}>GitHub</Badge>
</Container>
```

The basic components are `Badge`, `BadgeCard`, `Button`, `Card`, `Cards`,
`Container`, `Lead`, `Logo`, `Step`, `Steps`, `Title`, `Typography` and
`Wordmark`. `Badge` is an inline label with an optional `icon`. `BadgeCard` is a
small card with an `icon`, a `title` and a line of `text`. Both become links
when you pass `href`. Use `Card` inside `Cards` and `Step` inside `Steps`. On a
linked card, anchor attributes such as `target`, `rel` and `aria-label` apply to
the link inside the list item. Step titles are `h3` headings: set `headingLevel`
on each `Step` to put them one level below the heading of their section.

Components pass `class` and other HTML attributes to their root element.
`Container`, `Typography` and `Title` render the element named in `tag`, such as
`tag="section"` or `tag="h3"`. `Button` renders `<button type="button">` unless
you set `type`, and a link with `tag="a"`. A `full` button fills the width of
its container, so the layout sets its width.

## Plugin sites

A plugin site supplies its own navigation, repository and release version. For
example, a layout in `src/layouts/` can read the version from the plugin's
`package.json` and put its own search in the header.

```astro
---
import Footer from '@mootant/design/components/Footer.astro'
import Header from '@mootant/design/components/Header.astro'
import Search from '@mootant/design/components/Search.astro'
import Body from '@mootant/design/components/Body.astro'
import Head from '@mootant/design/components/Head.astro'
import Html from '@mootant/design/components/Html.astro'
import { version } from '../../package.json'
import '@mootant/design/styles/index.css'

const homeHref = '/my-plugin/'
const githubHref = 'https://github.com/example/my-plugin'
const links = [
  { title: 'Guide', href: `${homeHref}guide/` },
  { title: 'Mutators', href: `${homeHref}mutators/` },
]
---

<Html lang="en">
  <Head
    siteName="My plugin"
    description="Mutation operators and setup instructions for My plugin."
  >
    <link
      rel="icon"
      href={`${homeHref}favicon.svg`}
    />
  </Head>
  <Body>
    <Header
      {links}
      {homeHref}
      {githubHref}
      {version}
      versionHref={`${githubHref}/releases/tag/v${version}`}
    >
      <Search
        slot="search"
        indexUrl={`${homeHref}search-index.json`}
      />
    </Header>
    <main
      id="main-content"
      tabindex="-1"
    >
      <slot />
    </main>
    <Footer>
      <p>
        <a href={`${githubHref}/blob/main/license.md`}>License</a>
      </p>
    </Footer>
  </Body>
</Html>
```

`Head` preloads the shared fonts and uses Astro's `site` setting to build the
canonical URL for each page. The URL leaves out `.html`, so with
`build.format: 'file'` the page `guide/intro.html` gets `/guide/intro`. For a
static site without the `site` setting, pass an absolute `canonical` URL. Use
`title` for the page title and `image` for its social preview. Place the site's
manifest, sitemap, Markdown alternate links or additional social metadata inside
`Head` alongside the favicon. When your Astro config enables `security.csp`,
pass `csp` to `Head`. On prerendered pages it adds the hashes of the inline
scripts, which restore the theme and the scroll position of `Sidebar` before
paint, to the site's policy. A page rendered on demand sends its policy before
`Head` renders, so the policy blocks these scripts there. To let them run, turn
streaming off, with `experimentalDisableStreaming` in the Node adapter.

`Header` uses the same links on desktop and mobile. Set `current: true` on the
active link. The `brand` slot replaces the default `Wordmark` and
`mobile-navigation` takes a [`Sidebar`](#sidebar), which stands in for the links
on small screens. `HeaderTools` and `VersionBadge` can also be used separately.
Pass `githubHref` to the tools and `version` and an optional `href` to the
badge. The skip link points to `#main-content` by default. Set `skipHref` on the
header or `href` on a standalone `SkipToContent` to use another target.

`Body` renders a notice above the header when you supply content in its `banner`
slot.

The plugin footer uses the default slot for license and copyright text. Use the
`brand` slot for a logo that links to `homeHref` in either layout. Pass
`socialLinks` for icon links, each with a `title`, `href` and `icon`. A site
that needs navigation columns can supply `sections`, each with a `title` and a
list of `links` (`title` and `href`).

Components take their interface text from props with English defaults, so a site
can translate them.

| Component         | Text props                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| `Header`          | `homeLabel`, `navigationLabel`, `menuLabel`, `skipLabel`, and `themeLabel` and `githubLabel` for its tools       |
| `HeaderTools`     | `themeLabel`, `githubLabel`                                                                                      |
| `SkipToContent`   | `label` or the default slot                                                                                      |
| `Footer`          | `homeLabel`, `navigationLabel`, `socialLabel`                                                                    |
| `Breadcrumbs`     | `aria-label`, `homeLabel`                                                                                        |
| `Sidebar`         | `aria-label`                                                                                                     |
| `TableOfContents` | `label`, which is both its heading and the name of its navigation                                                |
| `Command`         | `copyLabel` for the button and `copiedLabel`, which screen readers announce after a copy                         |
| `Search`          | `label`, `placeholder`, `closeLabel`, `resultsLabel` and the messages `loadingText`, `emptyText` and `errorText` |

In `emptyText`, `{query}` stands for the search query, as in the default
`No results for “{query}”`.

### Search

`Search` reads a JSON array from the site's `indexUrl` when someone opens
search. Each entry describes a page or heading, as the `SearchDocument` type
from the package root describes. Relative result URLs resolve against the index
URL.

```json
[
  {
    "url": "guide/#installation",
    "title": "Installation",
    "titles": ["Guide"],
    "text": "Install the plugin as a development dependency."
  }
]
```

To build the index from Markdown and MDX pages, add `rehypeSearchSections` to
the unified processor from `@astrojs/markdown-remark`, after `rehypeHeadingIds`.
It splits each page at its second and third level headings and keeps the
sections in the `searchSections` field of the frontmatter that `render()`
returns.

```ts
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark'
import { rehypeSearchSections } from '@mootant/design'
import { defineConfig } from 'astro/config'

export default defineConfig({
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeHeadingIds, rehypeSearchSections],
    }),
  },
})
```

An endpoint then turns the sections of each page into index entries with
`getSearchDocuments`. Its last argument lists the titles above the page's
headings, the page title last.

```ts
// src/pages/search-index.json.ts
import type { SearchSection } from '@mootant/design'
import type { APIRoute } from 'astro'

import { getCollection, render } from 'astro:content'
import { getSearchDocuments } from '@mootant/design'

export const GET: APIRoute = async () => {
  let pages = await getCollection('docs')
  let documents = await Promise.all(
    pages.map(async page => {
      let { remarkPluginFrontmatter } = await render(page)
      return getSearchDocuments(
        remarkPluginFrontmatter['searchSections'] as SearchSection[],
        `docs/${page.id}/`,
        ['Docs', page.data.title],
      )
    }),
  )
  return Response.json(documents.flat())
}
```

### Content

`@mootant/design/styles/article.css` styles Markdown content inside `<article>`:
headings, lists, inline code, quotes, tables and `details`. It also covers the
classes of the Mootant docs, such as `lead`, `callout`, `badges`, `terminal` and
the diff and highlight lines of code blocks. Import it after `index.css` in the
layout of content pages.

`shikiTheme` from the package root colors code with the `--color-code-*`
variables, so code blocks follow the page theme. Pass it to
`markdown.shikiConfig.theme` or to the `theme` prop of Astro's `Code` component.

```ts
import { shikiTheme } from '@mootant/design'
import { defineConfig } from 'astro/config'

export default defineConfig({
  markdown: {
    shikiConfig: { theme: shikiTheme },
  },
})
```

### Documentation pages

| Component         | Site data                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Breadcrumbs`     | Pass `homeHref` and an ordered `items` array of `{ title, href? }`. The last item names the current page.                                |
| `Command`         | Pass the shell command in `command`. The copy button copies the command without the prompt. Set `copyEvent` to name its analytics event. |
| `MutantDiff`      | Pass the original code in `before` and the changed code in `after`.                                                                      |
| `MutatorCards`    | Pass `mutators` in display order. Each item has `title`, `href`, `shortDescription` and an `example` with `before` and `after`.          |
| `Sidebar`         | Pass the pages of the site in `sections` and the address of the open page in `current`. See [Sidebar](#sidebar).                         |
| `TableOfContents` | Pass Astro Markdown `headings`. The component links to the page's level two and three heading IDs.                                       |

#### Sidebar

`sections` lists groups of pages in reading order. Each group has a `title` and
`links` (`title` and `href`), and a group with a page of its own has its address
in `href`. The link whose `href` equals `current` is marked as the open page.

```astro
---
import Sidebar from '@mootant/design/components/Sidebar.astro'
import Header from '@mootant/design/components/Header.astro'
import '@mootant/design/styles/scrollbar.css'

const { links, sections } = Astro.props
const current = Astro.url.pathname.replace(/\.html$/, '')
---

<Header {links}>
  <Sidebar
    slot="mobile-navigation"
    {sections}
    {current}
    mobile
  />
</Header>
<div class="layout">
  <Sidebar
    {sections}
    {current}
  />
  <main
    id="main-content"
    tabindex="-1"
  >
    <slot />
  </main>
</div>
```

The sidebar shows on screens from 800px wide, and the layout sets the width of
its column. The copy with `mobile` is for the menu of `Header` on smaller
screens. The sidebar keeps its scroll position from page to page, separately for
each `base` of the sites on one domain.

With `build.format: 'file'`, `Astro.url.pathname` ends in `.html` in the build,
so remove the extension as above when your links have none.

### Analytics

Components send nothing to analytics. They report what a user does, such as
opening search or copying a command, and the site passes these actions to its
own analytics with `onTrack` from `@mootant/design/client`. The callback
receives the name of each action.

```astro
<script>
  import { onTrack } from '@mootant/design/client'

  onTrack(name => {
    window.fathom?.trackEvent(name)
  })
</script>
```

`onTrack` also reports clicks on any element with `data-track`, the site's own
links and buttons included, and middle clicks on such links. It returns a
function that stops the reports.

| Component      | Actions                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------- |
| `Command`      | `code block: copied` or the name in `copyEvent`                                              |
| `Footer`       | `github: opened from footer` and the like for social links, with the link title in lowercase |
| `HeaderTools`  | `theme: light`, `theme: dark` and `github: opened from header`                               |
| `Search`       | `search: opened`, `search: result opened`, `search: nothing found` and `search: failed`      |
| `VersionBadge` | `release notes: opened` when it has `href`, or the name in its `data-track`                  |

## Resources

| Import path                          | Contents                                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@mootant/design`                    | Build helpers: `shikiTheme`, `rehypeSearchSections` and `getSearchDocuments`, with the `SearchDocument` and `SearchSection` types.                                             |
| `@mootant/design/client`             | Browser helpers: `onTrack`, which passes the actions that components report to the site's analytics.                                                                           |
| `@mootant/design/components/*.astro` | Individual Astro components such as `Badge.astro` and `Container.astro`.                                                                                                       |
| `@mootant/design/styles/*.css`       | Individual style sheets. Import `article.css` for Markdown content and `scrollbar.css` for elements marked with `data-scrollbar`, both separately.                             |
| `@mootant/design/icons/*.svg`        | Individual SVG icons such as `github.svg` and `copy.svg`.                                                                                                                      |
| `@mootant/design/branding/*.svg`     | Adaptive `logo.svg` and `wordmark.svg`, plus fixed `-light` and `-dark` versions of each. Without the color variables, as in `<img>`, the adaptive files use the light colors. |
| `@mootant/design/fonts/*.woff2`      | Sora regular and bold and JetBrains Mono regular.                                                                                                                              |

If you write your own `<head>`, preload fonts using the same asset URLs as the
style sheet.

```astro
---
import sora from '@mootant/design/fonts/sora-regular.woff2?url'
---

<link
  rel="preload"
  as="font"
  href={sora}
  type="font/woff2"
  crossorigin
/>
```

Node.js tools can read the same source files when generating a document.

```js
import { readFile } from 'node:fs/promises'

const icon = await readFile(
  new URL(import.meta.resolve('@mootant/design/icons/copy.svg')),
  'utf8',
)
```

## Local checks

Install dependencies with `pnpm install --frozen-lockfile` and run `pnpm test`.

## Contributing

See the [Contributing Guide](contributing.md).

## License

MIT &copy; [Azat S.](https://azat.io)
