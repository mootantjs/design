import eslintConfig from '@azat-io/eslint-config'

export default await eslintConfig({
  perfectionist: true,
  typescript: true,
  astro: true,
  node: true,
})
