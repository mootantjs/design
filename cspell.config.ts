import { defineConfig } from 'cspell'

export default defineConfig({
  words: [
    'azat',
    'changelogithub',
    'frontmatter',
    'kimi',
    'minisearch',
    'mootant',
    'mootantjs',
    'opencode',
    'prerendered',
    'qoder',
    'qwen',
    'shiki',
    'wordmark',
  ],
  dictionaries: ['css', 'html', 'node', 'npm', 'typescript'],
  ignorePaths: ['.github', 'changelog.md', 'pnpm-lock.yaml'],
  useGitignore: true,
  language: 'en',
})
